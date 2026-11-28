// META DATA for skills, roles, interests
export const META_ROLES = [
  'Frontend', 'Backend', 'Full-Stack', 'AI/ML', 'DevOps', 'UI/UX',
  'Mobile', 'Data Science', 'Blockchain', 'Embedded / IoT', 'Product Manager', 'Other'
];

export const META_SKILLS = [
  'React', 'Vue', 'Angular', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS',
  'Node.js', 'Express.js', 'Python', 'Django', 'FastAPI', 'Go', 'Rust', 'Java', 'Spring Boot',
  'C++', 'C#', '.NET', 'PHP', 'Ruby on Rails',
  'PyTorch', 'TensorFlow', 'Scikit-learn', 'LangChain', 'RAG', 'OpenAI API',
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Terraform', 'CI/CD',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Supabase',
  'React Native', 'Flutter', 'Swift', 'Kotlin', 'Android',
  'Figma', 'Design Systems', 'User Research', 'Prototyping',
  'Solidity', 'Web3.js', 'Smart Contracts',
  'GraphQL', 'REST API', 'WebSockets', 'Socket.IO',
  'Pandas', 'NumPy', 'Data Visualization', 'SQL',
  'Git', 'Linux', 'Bash', 'Networking',
];

export const META_INTERESTS = [
  'AI & Machine Learning', 'Web Development', 'Mobile Development', 'Open Source Software',
  'Startups & Entrepreneurship', 'Blockchain & Web3', 'DevOps & Cloud', 'Data Science',
  'Cybersecurity', 'UI/UX & Design', 'Robotics & IoT', 'Game Development',
  'Developer Tools', 'Productivity', 'Technical Writing', 'Community Building',
];

export const LOOKING_FOR_OPTIONS = [
  'Hackathon Teammates', 'Co-founder', 'Job Opportunities', 'Open Source Collaborators',
  'Mentors', 'Mentees', 'Investors', 'Technical Partners', 'Side-Project Partners',
];

export const META_LOOKING_FOR = LOOKING_FOR_OPTIONS;

export const AVATAR_URLS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
];

export const AVATAR_PRESETS = AVATAR_URLS;

export const BADGE_DEFINITIONS = [
  { id: 'first_contact',    name: 'First Contact',    desc: 'Complete first challenge.',           icon: 'Sparkles', color: 'from-amber-400 to-orange-500' },
  { id: 'social_butterfly', name: 'Social Butterfly', desc: 'Meet 5 distinct partners.',           icon: 'Users',    color: 'from-pink-500 to-rose-500' },
  { id: 'cross_stack',      name: 'Cross-Stack',      desc: 'Connect with 4 different roles.',     icon: 'Layers',   color: 'from-blue-500 to-cyan-400' },
  { id: 'code_breaker',     name: 'Code Breaker',     desc: 'Complete 5 coding challenges.',       icon: 'Terminal', color: 'from-emerald-400 to-teal-500' },
  { id: 'puzzle_master',    name: 'Puzzle Master',    desc: 'Complete 10 logic challenges.',       icon: 'Brain',    color: 'from-purple-500 to-indigo-600' },
  { id: 'speed_runner',     name: 'Speed Runner',     desc: 'Earn 3 speed bonuses.',              icon: 'Zap',      color: 'from-yellow-400 to-amber-500' },
  { id: 'explorer',         name: 'Explorer',         desc: 'Discover all venue stations.',        icon: 'Compass',  color: 'from-cyan-400 to-blue-600' },
  { id: 'champion',         name: 'Champion',         desc: 'Finish in Top 3 when event closes.', icon: 'Trophy',   color: 'from-amber-300 to-yellow-600' },
];

export const LEVEL_TIERS = [
  { level: 1, title: 'Newbie',    minPoints: 0,   maxPoints: 49,    unlockedCategories: ['Logic & Puzzles', 'Split Trivia'] },
  { level: 2, title: 'Connector', minPoints: 50,  maxPoints: 149,   unlockedCategories: ['Logic & Puzzles', 'Split Trivia', 'Coding & Tech', 'People'] },
  { level: 3, title: 'Builder',   minPoints: 150, maxPoints: 299,   unlockedCategories: ['Logic & Puzzles', 'Split Trivia', 'Coding & Tech', 'People', 'Venue Hunt'] },
  { level: 4, title: 'Architect', minPoints: 300, maxPoints: 499,   unlockedCategories: ['Logic & Puzzles', 'Split Trivia', 'Coding & Tech', 'People', 'Venue Hunt', 'Creative / Photo'] },
  { level: 5, title: 'Legend',    minPoints: 500, maxPoints: 99999, unlockedCategories: ['All Categories Unlocked'] },
];
