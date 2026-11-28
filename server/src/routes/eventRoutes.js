import express from 'express';
import { store } from '../data/store.js';
import { authMiddleware } from '../middleware/auth.js';
import { generateAIMatches, sanitizePublicUser } from '../services/aiService.js';

const router = express.Router();

// GET /api/events/:code
router.get('/:code', (req, res) => {
  const event = store.events.get(req.params.code.toUpperCase());
  if (!event) {
    return res.status(404).json({ message: 'Event not found.' });
  }
  return res.json({
    event: {
      code: event.code,
      name: event.name,
      description: event.description,
      status: event.status,
      participantsCount: event.participants ? event.participants.length : 0
    }
  });
});

// POST /api/events/:code/join
router.post('/:code/join', authMiddleware, (req, res) => {
  const event = store.events.get(req.params.code.toUpperCase());
  if (!event) {
    return res.status(404).json({ message: 'Event not found.' });
  }

  if (!event.participants.includes(req.user._id)) {
    event.participants.push(req.user._id);
  }

  return res.json({
    message: `Successfully joined ${event.name}`,
    eventCode: event.code
  });
});

// GET /api/events/:code/matches (Top 5 AI matches)
router.get('/:code/matches', authMiddleware, async (req, res) => {
  const currentUser = store.users.get(req.user._id);
  if (!currentUser) return res.status(404).json({ message: 'User not found.' });

  // Get all other attendees in this event
  const candidates = [];
  store.users.forEach((u) => {
    if (u._id !== currentUser._id && !u.isAdmin) {
      candidates.push(u);
    }
  });

  const matches = await generateAIMatches(currentUser, candidates);
  return res.json({ matches });
});

// GET /api/events/:code/challenges (Unlocked challenges matching level)
router.get('/:code/challenges', authMiddleware, (req, res) => {
  const currentUser = store.users.get(req.user._id);
  const userLevel = currentUser?.level || 1;

  const list = [];
  store.challenges.forEach((ch) => {
    // Return challenge meta without revealing split clues or answers
    list.push({
      _id: ch._id,
      title: ch.title,
      description: ch.description,
      category: ch.category,
      difficulty: ch.difficulty,
      points: ch.points,
      unlockLevel: ch.unlockLevel,
      timeLimitSec: ch.timeLimitSec,
      instructions: ch.instructions
    });
  });

  return res.json({ challenges: list });
});

// GET /api/events/:code/leaderboard
router.get('/:code/leaderboard', (req, res) => {
  const event = store.events.get(req.params.code.toUpperCase());
  const attendees = [];

  store.users.forEach((u) => {
    if (!u.isAdmin) {
      attendees.push({
        user: sanitizePublicUser(u),
        points: u.points || 0,
        level: u.level || 1,
        levelTitle: u.levelTitle || 'Newbie'
      });
    }
  });

  // Sort by points descending
  attendees.sort((a, b) => b.points - a.points);

  const leaderboard = attendees.map((item, idx) => ({
    rank: idx + 1,
    ...item
  }));

  return res.json({
    leaderboard,
    status: event ? event.status : 'live'
  });
});

export default router;
