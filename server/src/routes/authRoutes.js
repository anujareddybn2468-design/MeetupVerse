import express from 'express';
import bcrypt from 'bcryptjs';
import { store } from '../data/store.js';
import { generateToken, authMiddleware } from '../middleware/auth.js';
import { sanitizePublicUser } from '../services/aiService.js';

const router = express.Router();

// POST /api/auth/signup (Step 1 Account Form)
router.post('/signup', async (req, res) => {
  const { fullName, email, mobile, password, college, department, year } = req.body;

  if (!fullName || !email || !password || !college) {
    return res.status(400).json({ message: 'Full name, email, password, and college are required.' });
  }

  if (mobile && String(mobile).replace(/\D/g, '').length !== 10) {
    return res.status(400).json({ message: 'Mobile number must be exactly 10 digits.' });
  }

  if (store.users.has(email.toLowerCase())) {
    return res.status(400).json({ message: 'An account with this email already exists.' });
  }

  const userId = 'user_' + Date.now();
  const newUser = {
    _id: userId,
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    mobile: String(mobile).trim(),
    passwordHash: bcrypt.hashSync(password, 8),
    college: college.trim(),
    department: department?.trim() || '',
    year: year || '',
    role: '',
    skills: [],
    strongestSkill: '',
    interests: [],
    lookingFor: [],
    appearanceHint: 'Wearing attendee badge near the main area',
    funFact: '',
    projects: [],
    points: 0,
    level: 1,
    levelTitle: 'Newbie',
    badges: [],
    isAdmin: false,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    createdAt: new Date().toISOString()
  };

  store.users.set(userId, newUser);
  store.users.set(email.toLowerCase(), newUser);

  const token = generateToken({ _id: userId, email: newUser.email, isAdmin: false });
  return res.status(201).json({
    token,
    user: sanitizePublicUser(newUser)
  });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required.' });
  }

  const user = store.users.get(email.toLowerCase());
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const isValid = bcrypt.compareSync(password, user.passwordHash);
  if (!isValid) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const token = generateToken({ _id: user._id, email: user.email, isAdmin: user.isAdmin });
  return res.json({
    token,
    user: sanitizePublicUser(user)
  });
});

// GET /api/me
router.get('/me', authMiddleware, (req, res) => {
  const user = store.users.get(req.user._id);
  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }
  return res.json({ user: sanitizePublicUser(user) });
});

// PUT /api/me (Step 2 Skills Profile)
router.put('/me', authMiddleware, (req, res) => {
  const user = store.users.get(req.user._id);
  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  const {
    role,
    skills,
    strongestSkill,
    interests,
    lookingFor,
    appearanceHint,
    funFact,
    projects,
    avatar
  } = req.body;

  if (role) user.role = role;
  if (skills) user.skills = skills;
  if (strongestSkill) user.strongestSkill = strongestSkill;
  if (interests) user.interests = interests;
  if (lookingFor) user.lookingFor = lookingFor;
  if (appearanceHint) user.appearanceHint = appearanceHint;
  if (funFact !== undefined) user.funFact = funFact;
  if (projects) user.projects = projects;
  if (avatar) user.avatar = avatar;

  store.users.set(user._id, user);
  store.users.set(user.email, user);

  return res.json({
    message: 'Profile updated successfully.',
    user: sanitizePublicUser(user)
  });
});

// GET /api/meta/skills
router.get('/meta/skills', (req, res) => {
  return res.json({
    skills: [
      "React", "Vue", "Angular", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Python",
      "Django", "FastAPI", "Go", "Java", "Docker", "Kubernetes", "PostgreSQL", "MongoDB",
      "Redis", "PyTorch", "TensorFlow", "Google Gemini API", "Figma", "Design Systems"
    ]
  });
});

export default router;
