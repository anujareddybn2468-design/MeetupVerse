import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import sessionRoutes from './routes/sessionRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { store } from './data/store.js';

dotenv.config();

if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be configured in production.');
}

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map(v => v.trim()),
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
  }
});

app.set('io', io);

// Middleware
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map(v => v.trim());
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin not allowed by CORS'));
}, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use((req, res, next) => {
  res.on('finish', () => {
    try { store.save(); } catch (error) { console.error('Failed to persist request changes:', error.message); }
  });
  next();
});

// REST Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/admin', adminRoutes);

// Meta Skills Endpoint
app.get('/api/meta/skills', (req, res) => {
  res.json({
    skills: ["React", "TypeScript", "Node.js", "Python", "PyTorch", "Docker", "Figma", "Go", "PostgreSQL", "Tailwind CSS"]
  });
});

// Personal History
app.get('/api/me/history', (req, res) => {
  res.json({
    history: [
      { id: 1, title: "Caesar's Cipher Vault", partner: "Elena Rostova", pointsEarned: 35, date: "Just now" }
    ]
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'MeetupVerse Backend Server', timestamp: new Date().toISOString() });
});

// Real-Time Socket.IO Subscriptions
io.on('connection', (socket) => {
  socket.on('join:room', (roomName) => {
    socket.join(roomName);
  });

  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`MeetupVerse backend running on port ${PORT}`);
});
