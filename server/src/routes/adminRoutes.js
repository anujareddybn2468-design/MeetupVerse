import express from 'express';
import { store } from '../data/store.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Protect all admin routes
router.use(authMiddleware, adminMiddleware);

// POST /api/admin/events
router.post('/events', (req, res) => {
  const { code, name, description } = req.body;
  if (!code || !name) return res.status(400).json({ message: 'Code and name required.' });

  const newEvent = {
    code: code.toUpperCase().trim(),
    name: name.trim(),
    description: description?.trim() || '',
    status: 'live',
    stationCode: 'STATION' + Math.floor(10 + Math.random() * 90),
    participants: [],
    createdAt: new Date().toISOString()
  };

  store.events.set(newEvent.code, newEvent);
  return res.status(201).json({ event: newEvent });
});

// PUT /api/admin/events/:code/status (Go Live, Freeze, Close)
router.put('/events/:code/status', (req, res) => {
  const { status } = req.body;
  const event = store.events.get(req.params.code.toUpperCase());
  if (!event) return res.status(404).json({ message: 'Event not found.' });

  event.status = status; // 'live' | 'frozen' | 'closed'

  const io = req.app.get('io');
  if (io) {
    io.to(`event:${event.code}`).emit('event:status', status);
  }

  return res.json({ message: `Event is now ${status}`, status });
});

// POST /api/admin/events/:code/rotate-stations
router.post('/events/:code/rotate-stations', (req, res) => {
  const event = store.events.get(req.params.code.toUpperCase());
  if (!event) return res.status(404).json({ message: 'Event not found.' });

  event.stationCode = 'STATION' + Math.floor(10 + Math.random() * 90);
  return res.json({ stationCode: event.stationCode });
});

// GET /api/admin/proofs
router.get('/proofs', (req, res) => {
  const list = Array.from(store.proofs.values()).filter(p => p.status === 'pending');
  return res.json({ proofs: list });
});

// POST /api/admin/proofs/:id/review
router.post('/proofs/:id/review', (req, res) => {
  const { action, reason } = req.body;
  const proof = store.proofs.get(req.params.id);
  if (!proof) return res.status(404).json({ message: 'Proof not found.' });

  proof.status = action === 'approve' ? 'approved' : 'rejected';
  proof.reviewReason = reason;

  return res.json({ message: `Proof ${action}ed.` });
});

// POST /api/admin/points/adjust
router.post('/points/adjust', (req, res) => {
  const { userId, delta, reason } = req.body;
  const user = store.users.get(userId);
  if (!user) return res.status(404).json({ message: 'User not found.' });

  user.points = Math.max(0, (user.points || 0) + Number(delta));
  store.pointsLedger.push({
    userId,
    delta: Number(delta),
    reason,
    timestamp: new Date().toISOString()
  });

  return res.json({
    message: 'Points adjusted.',
    newTotal: user.points
  });
});

export default router;
