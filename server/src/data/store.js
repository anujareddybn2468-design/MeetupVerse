import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const dataDirectory = path.resolve(process.env.DATA_DIR || './data');
const dataFile = path.join(dataDirectory, 'meetupverse-data.json');

const makeChallenge = (id, title, category, difficulty, description, instructions, points, unlockLevel, clueA, clueB, answer, hints = []) => ({
  _id: id, title, category, difficulty, description, instructions, points, unlockLevel,
  timeLimitSec: 180, clueA, clueB, answerNormalized: String(answer).toUpperCase().replace(/[^A-Z0-9]/g, ''), hints
});

const defaultChallenges = [
  makeChallenge('ch_001', 'Neural Network Number Guessing', 'Coding & Tech', 'Hard', 'Combine two partial clues to find the neural network layer size.', 'Each player shares their partial result and solve together.', 40, 2, 'Your result is 3.', 'The other result is 4. Multiply both numbers.', '12', ['Check whether the task asks you to multiply.', 'Multiply the two numbers.']),
  makeChallenge('ch_002', 'Logic Gate Labyrinth', 'Logic & Puzzles', 'Medium', 'Combine the input values and gate sequence to find the output.', 'Read both clue halves aloud and calculate the output together.', 20, 1, 'Input values: (1, 0).', 'Gate sequence: AND, then XOR, then OR. The second input to the final OR is 1.', '1', ['Work through the gates in order.', 'Remember that OR returns 1 if either input is 1.']),
  makeChallenge('ch_003', 'Binary Trivia Split', 'Split Trivia', 'Medium', 'Technology trivia with half the context given to each player.', 'Combine the company and decade clues.', 20, 1, 'The programming language is Python.', 'It was first released in the 1990s.', 'PYTHON1990S', ['Combine the language and decade.', 'Use the format PYTHON1990S.']),
  makeChallenge('ch_004', 'Venue Station Alpha', 'Venue Hunt', 'Easy', 'Find the hidden station code at the designated venue location.', 'Use both location clues to find the station.', 10, 3, 'The station is near registration.', 'Look for the sign marked STATION42.', 'STATION42'),
  makeChallenge('ch_005', 'Startup Pitch Collab', 'Creative / Photo', 'Hard', 'Create a 60-second joint startup pitch and submit it for review.', 'Combine technical skill and product vision into one pitch.', 40, 4, 'Bring a technical skill.', 'Bring a product idea and explain its value.', 'PITCH'),
  makeChallenge('ch_006', 'Stack Overflow Trivia', 'Split Trivia', 'Easy', 'Classic web development trivia split between two players.', 'Share both clues and identify the answer.', 10, 1, 'The language is JavaScript.', 'It commonly runs in a web browser.', 'JAVASCRIPT'),
  makeChallenge('ch_007', 'Password Hash Challenge', 'Logic & Puzzles', 'Hard', 'Combine partial clues to reconstruct a short token.', 'Share the prefix and suffix and combine them.', 40, 1, 'The prefix is MEETUP.', 'The suffix is VERSE.', 'MEETUPVERSE'),
  makeChallenge('ch_008', 'Human Algorithm', 'People', 'Medium', 'Discover a person matching the combined profile hint.', 'Combine role and skill clues to identify a match.', 20, 2, 'Find someone in the Backend role.', 'Their strongest skill is Node.js.', 'BACKENDNODEJS'),
  makeChallenge('ch_009', 'UI Color Code', 'Coding & Tech', 'Easy', 'Reconstruct a hex color from split RGB components.', 'Combine the red, green and blue channel values.', 10, 2, 'Red channel: FF.', 'Green and blue channels: 00 and 00.', 'FF0000'),
  makeChallenge('ch_010', 'API Endpoint Puzzle', 'Coding & Tech', 'Medium', 'Combine two halves of an API endpoint.', 'Join the route fragments in the correct order.', 20, 2, 'First path: /api/events/', 'Second path: TC2026', 'API EVENTSTC2026')
];

const defaultUsers = () => {
  const attendee = {
    _id: 'user_jamie_101', fullName: 'Jamie Parker', email: 'jamie.parker@techverse.io', mobile: '',
    passwordHash: bcrypt.hashSync('password123', 8), college: 'Stanford University', department: 'Computer Science', year: 'Senior',
    role: 'Frontend', skills: [{ name: 'React', level: 'Strong' }, { name: 'TypeScript', level: 'Intermediate' }],
    strongestSkill: 'React', interests: ['AI & Machine Learning', 'Startups & Entrepreneurship', 'Open Source Software'],
    lookingFor: ['Hackathon Teammates', 'Co-founder'], appearanceHint: 'Wearing a navy hoodie near the demo stage',
    funFact: 'Enjoys building collaborative developer tools.', projects: [], points: 175, level: 3, levelTitle: 'Builder',
    badges: ['first_contact', 'social_butterfly', 'code_breaker'], isAdmin: false,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80', createdAt: new Date().toISOString()
  };
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin1234';
  const admin = {
    _id: 'user_admin_001', fullName: 'MeetupVerse Admin', email: 'admin@meetupverse.io', mobile: '',
    passwordHash: bcrypt.hashSync(adminPassword, 8), college: 'MeetupVerse', department: 'Administration', year: '',
    role: 'Admin', skills: [], strongestSkill: '', interests: [], lookingFor: [], appearanceHint: '', funFact: '', projects: [],
    points: 0, level: 1, levelTitle: 'Admin', badges: [], isAdmin: true,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80', createdAt: new Date().toISOString()
  };
  return [attendee, admin];
};

const store = {
  users: new Map(), events: new Map(), challenges: new Map(), sessions: new Map(), proofs: new Map(), pointsLedger: [],
  save() {
    fs.mkdirSync(dataDirectory, { recursive: true });
    const payload = {
      users: [...new Map([...this.users.values()].map(user => [user._id, user])).values()],
      events: [...this.events.entries()], challenges: [...this.challenges.entries()],
      sessions: [...this.sessions.entries()], proofs: [...this.proofs.entries()], pointsLedger: this.pointsLedger
    };
    const temporaryFile = `${dataFile}.tmp`;
    fs.writeFileSync(temporaryFile, JSON.stringify(payload, null, 2), 'utf8');
    fs.renameSync(temporaryFile, dataFile);
  }
};

for (const user of defaultUsers()) {
  store.users.set(user._id, user);
  store.users.set(user.email, user);
}
for (const challenge of defaultChallenges) store.challenges.set(challenge._id, challenge);
store.events.set('TC2026', {
  code: 'TC2026', name: 'TechConnect 2026',
  description: "A collaborative technology meetup for builders, designers and innovators.",
  status: 'live', stationCode: 'STATION42', participants: ['user_jamie_101'], createdAt: new Date().toISOString()
});

try {
  if (fs.existsSync(dataFile)) {
    const saved = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    for (const user of saved.users || []) { store.users.set(user._id, user); store.users.set(user.email, user); }
    for (const [key, value] of saved.events || []) store.events.set(key, value);
    for (const [key, value] of saved.challenges || []) store.challenges.set(key, value);
    for (const [key, value] of saved.sessions || []) store.sessions.set(key, value);
    for (const [key, value] of saved.proofs || []) store.proofs.set(key, value);
    store.pointsLedger = saved.pointsLedger || [];
  }
} catch (error) {
  console.error(`Could not load MeetupVerse data from ${dataFile}:`, error.message);
  throw error;
}

export { store };
