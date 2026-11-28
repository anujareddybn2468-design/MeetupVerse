import { META_SKILLS, META_INTERESTS } from '../utils/constants';

export const MOCK_USER = {
  _id: 'user_jamie_101',
  fullName: 'Jamie Parker',
  email: 'jamie.parker@techverse.io',
  role: 'Frontend',
  college: 'Stanford University',
  department: 'Computer Science',
  year: 'Senior',
  points: 175,
  level: 3,
  levelTitle: 'Builder',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  skills: [
    { name: 'React', level: 'Strong' },
    { name: 'TypeScript', level: 'Intermediate' },
    { name: 'Tailwind CSS', level: 'Strong' },
    { name: 'UI/UX Design', level: 'Intermediate' },
  ],
  strongestSkill: 'React',
  interests: ['AI & Machine Learning', 'Startups & Entrepreneurship', 'Open Source Software'],
  lookingFor: ['Hackathon Teammates', 'Co-founder'],
  appearanceHint: 'Wearing navy blue hoodie and round glasses near the demo stage',
  funFact: 'Won 2 national hackathons and built my first npm package at 17.',
  projects: [
    { title: 'OpenCanvas', tech: 'React, TypeScript, WebSockets', description: 'Real-time collaborative diagramming workspace for tech teams.' },
  ],
  badges: ['first_contact', 'social_butterfly', 'code_breaker'],
  distinctPartners: 4,
  completedChallenges: 7,
  isAdmin: true,
  github: 'https://github.com/jamieparker',
  linkedin: 'https://linkedin.com/in/jamieparker',
};

export const MOCK_EVENT = {
  code: 'TC2026',
  name: 'TechConnect 2026',
  description: "Silicon Valley's premier interactive networking hackathon & technology gathering.",
  status: 'live',
  participantsCount: 142,
  createdAt: '2026-11-27T10:00:00Z',
};

export const MOCK_MATCHES = [
  {
    candidate: {
      _id: 'user_elena_202',
      fullName: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
      role: 'AI/ML',
      college: 'UC Berkeley',
      strongestSkill: 'PyTorch',
      skills: [{ name: 'PyTorch', level: 'Strong' }, { name: 'Python', level: 'Strong' }, { name: 'LangChain', level: 'Strong' }],
      appearanceHint: 'Wearing an orange lanyard next to the AI showcase booth.',
    },
    score: 96,
    reason: "Complementary superpower: Elena's PyTorch/RAG depth + your React frontend makes you an ideal hackathon team.",
    icebreakers: [
      "Have you experimented with Gemini 1.5's multimodal audio or video tokens recently?",
      'What is the most challenging inference bottleneck you tackled in PyTorch?',
    ],
  },
  {
    candidate: {
      _id: 'user_marcus_203',
      fullName: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
      role: 'Backend',
      college: 'MIT',
      strongestSkill: 'Go',
      skills: [{ name: 'Go', level: 'Strong' }, { name: 'Kubernetes', level: 'Strong' }, { name: 'PostgreSQL', level: 'Intermediate' }],
      appearanceHint: 'Grey Patagonia vest standing near the central coffee station.',
    },
    score: 91,
    reason: 'Architectural synergy: Marcus is looking for a frontend partner for a high-throughput microservice startup.',
    icebreakers: [
      'What Go concurrency patterns do you swear by for microservice pipelines?',
      'Have you worked with distributed locks in Redis or Postgres advisory locks?',
    ],
  },
  {
    candidate: {
      _id: 'user_aisha_204',
      fullName: 'Aisha Patel',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
      role: 'UI/UX',
      college: 'Carnegie Mellon',
      strongestSkill: 'Figma',
      skills: [{ name: 'Figma', level: 'Strong' }, { name: 'Design Systems', level: 'Strong' }, { name: 'User Research', level: 'Intermediate' }],
      appearanceHint: 'Bright green jacket with an iPad sketching wireframes.',
    },
    score: 88,
    reason: 'Design-system pairing: Aisha specializes in micro-interactions and needs a React developer who cares about fluid 60fps CSS.',
    icebreakers: [
      'What is your opinion on token-based design systems with Tailwind?',
      'How do you usually conduct rapid usability testing during 48-hour events?',
    ],
  },
  {
    candidate: {
      _id: 'user_dev_205',
      fullName: 'Devon Zhang',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
      role: 'DevOps',
      college: 'University of Waterloo',
      strongestSkill: 'Docker',
      skills: [{ name: 'Docker', level: 'Strong' }, { name: 'Terraform', level: 'Intermediate' }, { name: 'AWS', level: 'Strong' }],
      appearanceHint: 'Black tee with Kubernetes logo sitting in row 3.',
    },
    score: 83,
    reason: 'Infrastructure balance: Devon loves zero-downtime CI/CD pipelines and wants to connect with creative developers.',
    icebreakers: [
      'Have you tried GitOps with ArgoCD for a React/Node stack before?',
      'What is the smallest container image you have ever shipped for a frontend build?',
    ],
  },
  {
    candidate: {
      _id: 'user_priya_206',
      fullName: 'Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&q=80',
      role: 'Data Science',
      college: 'IIT Bombay',
      strongestSkill: 'Pandas',
      skills: [{ name: 'Pandas', level: 'Strong' }, { name: 'Python', level: 'Strong' }, { name: 'SQL', level: 'Intermediate' }],
      appearanceHint: 'Red dupatta, sitting in the data analytics zone.',
    },
    score: 78,
    reason: 'Data + UI synergy: Priya can provide real-time event analytics that your React dashboards can visualize.',
    icebreakers: [
      'Have you worked with streaming event data for live visualizations before?',
      'Which charting library do you prefer for real-time React dashboards?',
    ],
  },
];

export const MOCK_INVITES = [
  {
    _id: 'inv_001',
    inviterId: 'user_elena_202',
    inviterName: 'Elena Rostova',
    inviterRole: 'AI/ML',
    inviterAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
    challengeId: 'ch_001',
    challengeTitle: 'Neural Network Number Guessing',
    category: 'Coding & Tech',
    difficulty: 'Hard',
    points: 40,
    locationNote: 'Near the AI showcase booth, table 3',
    createdAt: new Date(Date.now() - 60000).toISOString(),
  },
  {
    _id: 'inv_002',
    inviterId: 'user_marcus_203',
    inviterName: 'Marcus Vance',
    inviterRole: 'Backend',
    inviterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    challengeId: 'ch_003',
    challengeTitle: 'Binary Trivia Split',
    category: 'Split Trivia',
    difficulty: 'Medium',
    points: 20,
    locationNote: 'Coffee station near main hall',
    createdAt: new Date(Date.now() - 30000).toISOString(),
  },
];

export const MOCK_CHALLENGES = [
  { _id: 'ch_001', title: 'Neural Network Number Guessing', category: 'Coding & Tech', difficulty: 'Hard', description: 'Each player receives a partial equation. Combine your numbers to find the neural layer size.', instructions: 'Player A gets an odd-even classification result, Player B gets the hidden layer count. The answer is the product.', points: 40, unlockLevel: 2 },
  { _id: 'ch_002', title: 'Logic Gate Labyrinth', category: 'Logic & Puzzles', difficulty: 'Medium', description: 'Navigate through a series of logic gates using boolean operations from both clue halves.', instructions: 'Player A gets input values, Player B gets the gate sequence. Verbally compute the output together.', points: 20, unlockLevel: 1 },
  { _id: 'ch_003', title: 'Binary Trivia Split', category: 'Split Trivia', difficulty: 'Medium', description: 'Technology trivia where each player has half the context. Discuss to find the answer.', instructions: 'Player A: Which company created Python? Player B: In what decade? Combine for the full answer.', points: 20, unlockLevel: 1 },
  { _id: 'ch_004', title: 'Venue Station Alpha', category: 'Venue Hunt', difficulty: 'Easy', description: 'Find the hidden station code at the designated venue location.', instructions: 'Player A gets the row location, Player B gets the column. Find the booth and enter the station code.', points: 10, unlockLevel: 3, locationNote: 'Start near the registration desk' },
  { _id: 'ch_005', title: 'Startup Pitch Collab', category: 'Creative / Photo', difficulty: 'Hard', description: 'Combine your top skills into a 60-second joint startup pitch. Submit your concept for admin review.', instructions: 'Player A brings their strongest technical skill. Player B brings their product vision. Create a compelling joint pitch together.', points: 40, unlockLevel: 4 },
  { _id: 'ch_006', title: 'Stack Overflow Trivia', category: 'Split Trivia', difficulty: 'Easy', description: 'Classic web development trivia split between two players.', instructions: 'Read your clue half aloud, listen to your partner\'s half, and deduce the common answer together.', points: 10, unlockLevel: 1 },
  { _id: 'ch_007', title: 'Password Hash Challenge', category: 'Logic & Puzzles', difficulty: 'Hard', description: 'Reverse-engineer a hashed token using partial plaintext from each player.', instructions: 'Player A gets the salt, Player B gets the input string prefix. Combine to construct the full token.', points: 40, unlockLevel: 1 },
  { _id: 'ch_008', title: 'Human Algorithm', category: 'People', difficulty: 'Medium', description: 'Discover who in the room matches a combined profile hint.', instructions: 'Player A: search for someone whose role matches your clue. Player B: verify their skill matches your hint. Enter their name as the answer.', points: 20, unlockLevel: 2 },
  { _id: 'ch_009', title: 'UI Color Code', category: 'Coding & Tech', difficulty: 'Easy', description: 'Reconstruct a hex color code from split RGB components.', instructions: 'Player A gets the Red channel value, Player B gets the Green and Blue values. Combine into a 6-character hex code.', points: 10, unlockLevel: 2 },
  { _id: 'ch_010', title: 'API Endpoint Puzzle', category: 'Coding & Tech', difficulty: 'Medium', description: 'Each player has half of an API endpoint path. Combine them correctly.', instructions: 'Player A: "/api/events/". Player B gets the route suffix. Combine the full path and normalize it.', points: 20, unlockLevel: 2 },
];

export const MOCK_SESSION = {
  _id: 'mock_session_1',
  state: 'Active',
  challenge: MOCK_CHALLENGES[1],
  timeLimitSec: 180,
  clue: 'Your clue: The gate sequence is AND → XOR → OR. Input: (1, 0)',
  hints: [],
  hintsUsed: 0,
  partnerA: {
    _id: 'user_jamie_101',
    fullName: 'Jamie Parker',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    role: 'Frontend',
    college: 'Stanford University',
    appearanceHint: 'Wearing navy blue hoodie and round glasses near the demo stage',
  },
  partnerB: {
    _id: 'user_marcus_203',
    fullName: 'Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    role: 'Backend',
    college: 'MIT',
    appearanceHint: 'Grey Patagonia vest standing near the central coffee station.',
  },
  handshakeCodeA: '7392',
  handshakeCodeB: '5841',
  locationNote: 'Main collaboration zone, table 7',
};

export const MOCK_LEADERBOARD = [
  { userId: 'user_elena_202', fullName: 'Elena Rostova',  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80', college: 'UC Berkeley',         points: 340, level: 4, levelTitle: 'Architect', badges: ['first_contact', 'code_breaker', 'speed_runner'] },
  { userId: 'user_marcus_203', fullName: 'Marcus Vance',   avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80', college: 'MIT',                points: 295, level: 4, levelTitle: 'Architect', badges: ['first_contact', 'social_butterfly'] },
  { userId: 'user_aisha_204',  fullName: 'Aisha Patel',    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80', college: 'Carnegie Mellon',    points: 260, level: 3, levelTitle: 'Builder',   badges: ['first_contact'] },
  { userId: 'user_dev_205',    fullName: 'Devon Zhang',    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80', college: 'U of Waterloo',      points: 215, level: 3, levelTitle: 'Builder',   badges: [] },
  { userId: 'user_jamie_101',  fullName: 'Jamie Parker',   avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80', college: 'Stanford University', points: 175, level: 3, levelTitle: 'Builder',   badges: ['first_contact', 'social_butterfly', 'code_breaker'] },
  { userId: 'user_priya_206',  fullName: 'Priya Sharma',   avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&q=80', college: 'IIT Bombay',         points: 140, level: 2, levelTitle: 'Connector', badges: [] },
];

export const MOCK_HISTORY = [
  { description: 'Completed: Logic Gate Labyrinth', points: 22, createdAt: new Date(Date.now() - 3600000).toISOString() },
  { description: 'Speed Bonus — Logic Gate Labyrinth', points: 5, createdAt: new Date(Date.now() - 3590000).toISOString() },
  { description: 'New Partner Bonus — Marcus Vance', points: 5, createdAt: new Date(Date.now() - 7200000).toISOString() },
  { description: 'Completed: Binary Trivia Split', points: 20, createdAt: new Date(Date.now() - 86400000).toISOString() },
  { description: 'Cross-Role Bonus', points: 5, createdAt: new Date(Date.now() - 86390000).toISOString() },
  { description: 'Admin Adjustment — Bonus participation', points: 10, createdAt: new Date(Date.now() - 172800000).toISOString() },
];

export const MOCK_PROOFS = [
  {
    _id: 'proof_001',
    sessionId: 'sess_creative_1',
    challengeTitle: 'Startup Pitch Collab',
    submitterName: 'Jamie Parker',
    partnerName: 'Elena Rostova',
    pitchText: 'AIOps Dashboard: A React frontend displaying live PyTorch model performance metrics for microservice anomaly detection. Combines Jamie\'s UI skills and Elena\'s ML expertise.',
    photoUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80',
    status: 'pending',
    submittedAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    _id: 'proof_002',
    sessionId: 'sess_creative_2',
    challengeTitle: 'Startup Pitch Collab',
    submitterName: 'Devon Zhang',
    partnerName: 'Priya Sharma',
    pitchText: 'DataOps Pipeline: A Terraform-managed AWS pipeline for real-time data ingestion, with Pandas-powered transformations served as REST APIs.',
    status: 'approved',
    reviewReason: '',
    submittedAt: new Date(Date.now() - 7200000).toISOString(),
  },
];
