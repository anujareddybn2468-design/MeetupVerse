import express from 'express';
import { store } from '../data/store.js';
import { authMiddleware } from '../middleware/auth.js';
import { sanitizePublicUser } from '../services/aiService.js';

const router = express.Router();

/**
 * Challenge & Gamification Session Engine
 */

// POST /api/sessions (Create Open or Directed Invite)
router.post('/', authMiddleware, (req, res) => {
  const { challengeId, locationNote, targetUserId, category } = req.body;
  const inviter = store.users.get(req.user._id);

  const sessionId = 'sess_' + Date.now();
  const challenge = store.challenges.get(challengeId) || Array.from(store.challenges.values())[0];

  const codeA = String(Math.floor(1000 + Math.random() * 9000));
  const codeB = String(Math.floor(1000 + Math.random() * 9000));

  const newSession = {
    _id: sessionId,
    challengeId: challenge._id,
    challenge,
    playerA: inviter._id,
    playerB: targetUserId || null,
    codeA,
    codeB,
    doneA: false,
    doneB: false,
    attemptsUsedA: 0,
    attemptsUsedB: 0,
    locationNote: locationNote || 'Near the main stage',
    state: targetUserId ? 'Matched' : 'Open', // Open | Matched | Active | Completed | Failed | PendingReview
    hintsUsed: 0,
    hints: [],
    expiresAt: new Date(Date.now() + 120 * 1000).toISOString(),
    createdAt: new Date().toISOString()
  };

  store.sessions.set(sessionId, newSession);

  // Broadcast invite via io if available
  const io = req.app.get('io');
  if (io) {
    io.to('event:TC2026').emit('invite:new', {
      _id: sessionId,
      challengeTitle: challenge.title,
      category: challenge.category,
      points: challenge.points,
      inviterId: inviter._id,
      inviterName: inviter.fullName,
      inviterRole: inviter.role,
      locationNote: newSession.locationNote
    });
  }

  return res.status(201).json({
    sessionId,
    message: 'Session created successfully.'
  });
});

// POST /api/sessions/:id/accept (Atomic claim)
router.post('/:id/accept', authMiddleware, (req, res) => {
  const session = store.sessions.get(req.params.id);
  if (!session) return res.status(404).json({ message: 'Session not found.' });

  if (session.state !== 'Open') {
    return res.status(409).json({ message: 'This invite has already been claimed by another attendee.' });
  }

  session.playerB = req.user._id;
  session.state = 'Matched';
  session.expiresAt = new Date(Date.now() + 300 * 1000).toISOString(); // 5-minute handshake

  const io = req.app.get('io');
  if (io) {
    io.to('event:TC2026').emit('invite:taken', { inviteId: session._id });

    // Notify Player A
    const partnerB = store.users.get(req.user._id);
    io.to(`user:${session.playerA}`).emit('session:matched', {
      _id: session._id,
      state: 'Matched',
      partner: sanitizePublicUser(partnerB),
      myCode: session.codeA,
      locationNote: session.locationNote
    });

    // Notify Player B
    const partnerA = store.users.get(session.playerA);
    io.to(`user:${session.playerB}`).emit('session:matched', {
      _id: session._id,
      state: 'Matched',
      partner: sanitizePublicUser(partnerA),
      myCode: session.codeB,
      locationNote: session.locationNote
    });
  }

  return res.json({
    sessionId: session._id,
    state: 'Matched'
  });
});

// POST /api/sessions/:id/handshake (Verify 4-digit code)
router.post('/:id/handshake', authMiddleware, (req, res) => {
  const { code } = req.body;
  const session = store.sessions.get(req.params.id);
  if (!session) return res.status(404).json({ message: 'Session not found.' });

  const isPlayerA = session.playerA === req.user._id;
  const isPlayerB = session.playerB === req.user._id;

  if (!isPlayerA && !isPlayerB) {
    return res.status(403).json({ message: 'Not a member of this session.' });
  }

  // Player A enters codeB; Player B enters codeA
  const targetCode = isPlayerA ? session.codeB : session.codeA;

  if (code === targetCode) {
    if (isPlayerA) session.doneA = true;
    if (isPlayerB) session.doneB = true;

    // If both verified, transition to Active
    if (session.doneA && session.doneB) {
      session.state = 'Active';

      const io = req.app.get('io');
      if (io) {
        // Strict Payload Isolation: Clue A to Player A, Clue B to Player B
        io.to(`user:${session.playerA}`).emit('session:started', {
          _id: session._id,
          clue: session.challenge.clueA,
          timeLimitSec: session.challenge.timeLimitSec,
          challenge: session.challenge
        });

        io.to(`user:${session.playerB}`).emit('session:started', {
          _id: session._id,
          clue: session.challenge.clueB,
          timeLimitSec: session.challenge.timeLimitSec,
          challenge: session.challenge
        });
      }
    }

    return res.json({
      verified: true,
      doneSelf: true,
      donePartner: isPlayerA ? session.doneB : session.doneA
    });
  } else {
    if (isPlayerA) session.attemptsUsedA++;
    if (isPlayerB) session.attemptsUsedB++;

    return res.status(400).json({
      verified: false,
      message: 'Incorrect 4-digit code.',
      attemptsUsed: isPlayerA ? session.attemptsUsedA : session.attemptsUsedB
    });
  }
});

// POST /api/sessions/:id/hint
router.post('/:id/hint', authMiddleware, (req, res) => {
  const session = store.sessions.get(req.params.id);
  if (!session) return res.status(404).json({ message: 'Session not found.' });

  if (session.hintsUsed >= 2) {
    return res.status(400).json({ message: 'Maximum 2 hints already requested.' });
  }

  const hintText = session.challenge.hints?.[session.hintsUsed] || 'Examine the first and last letters carefully.';
  session.hintsUsed++;
  session.hints.push(hintText);

  return res.json({
    hint: hintText,
    hintsUsed: session.hintsUsed
  });
});

// POST /api/sessions/:id/submit
router.post('/:id/submit', authMiddleware, (req, res) => {
  const { answer, pitchText, photoUrl } = req.body;
  const session = store.sessions.get(req.params.id);
  if (!session) return res.status(404).json({ message: 'Session not found.' });

  const isCreative = session.challenge.category === 'Creative / Photo';

  if (isCreative) {
    session.state = 'PendingReview';
    const proofId = 'proof_' + Date.now();
    const userA = store.users.get(session.playerA);
    const userB = store.users.get(session.playerB);

    store.proofs.set(proofId, {
      _id: proofId,
      sessionId: session._id,
      challengeTitle: session.challenge.title,
      teamMembers: [
        { fullName: userA?.fullName, role: userA?.role },
        { fullName: userB?.fullName, role: userB?.role }
      ],
      pitchText,
      photoUrl,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    });

    return res.json({
      state: 'PendingReview',
      message: 'Pitch queued for administrator review.'
    });
  }

  // Standard Solution Verification
  const normalized = String(answer || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const expected = session.challenge.answerNormalized;

  if (normalized === expected) {
    session.state = 'Completed';

    // Award Points Server-Side
    const basePoints = session.challenge.points;
    const speedBonus = 5; // simplified +25%
    const newPartnerBonus = 5;
    const crossRoleBonus = 5;
    const hintPenalty = session.hintsUsed * Math.round(basePoints * 0.25);
    const totalPoints = Math.max(0, basePoints + speedBonus + newPartnerBonus + crossRoleBonus - hintPenalty);

    [session.playerA, session.playerB].forEach(pid => {
      const u = store.users.get(pid);
      if (u) {
        u.points = (u.points || 0) + totalPoints;
        if (!u.badges.includes('first_contact')) {
          u.badges.push('first_contact');
        }
      }
    });

    const scoreBreakdown = {
      basePoints,
      speedBonus,
      newPartnerBonus,
      crossRoleBonus,
      hintPenalty,
      total: totalPoints
    };

    const io = req.app.get('io');
    if (io) {
      [session.playerA, session.playerB].forEach(pid => {
        io.to(`user:${pid}`).emit('session:completed', {
          _id: session._id,
          scoreBreakdown,
          badgesUnlocked: [{ name: 'First Contact', desc: 'Complete first challenge.' }]
        });
      });
      io.to('event:TC2026').emit('leaderboard:update');
    }

    return res.json({
      state: 'Completed',
      scoreBreakdown
    });
  } else {
    return res.status(400).json({
      message: 'Incorrect solution. Check with your partner!'
    });
  }
});

export default router;
