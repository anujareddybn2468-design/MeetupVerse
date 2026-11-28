import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI, eventAPI } from '../api/services';
import { META_SKILLS, META_INTERESTS, META_LOOKING_FOR, AVATAR_PRESETS } from '../utils/constants';
import { Sparkles, ArrowRight, UserPlus, Check, X, Shield, Plus, Trash2 } from 'lucide-react';

export const SignupWizard = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, updateUser, user } = useAuth();

  const [step, setStep] = useState(() => (searchParams.get('step') === '2' ? 2 : 1));

  // Step 1: Account
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [college, setCollege] = useState(user?.college || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [year, setYear] = useState(user?.year || '');

  // Step 2: Tech Profile
  const [role, setRole] = useState(user?.role || 'Frontend');
  const [selectedSkills, setSelectedSkills] = useState(() => user?.skills || [
    { name: 'React', level: 'Strong' },
    { name: 'TypeScript', level: 'Intermediate' },
    { name: 'Tailwind CSS', level: 'Strong' }
  ]);
  const [strongestSkill, setStrongestSkill] = useState(user?.strongestSkill || 'React');
  const [interests, setInterests] = useState(() => user?.interests || ['AI & Machine Learning', 'Startups & Entrepreneurship']);
  const [lookingFor, setLookingFor] = useState(() => user?.lookingFor || ['Hackathon Teammates', 'Just Networking']);
  const [appearanceHint, setAppearanceHint] = useState(user?.appearanceHint || 'Wearing attendee badge near main area');
  const [funFact, setFunFact] = useState(user?.funFact || '');
  const [projects, setProjects] = useState(() => user?.projects || [
    { title: '', tech: '', description: '' }
  ]);
  const [avatar, setAvatar] = useState(user?.avatar || AVATAR_PRESETS[0]);
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Step 1 Validation & Submission
  const handleStep1Submit = async (e) => {
    e.preventDefault();
    setError('');

    if (mobile && mobile.replace(/\D/g, '').length !== 10) {
      setError('Mobile number must be exactly 10 digits.');
      return;
    }

    setSubmitting(true);
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        const dummyUser = { fullName, email, college, department, year };
        login('mock_jwt_token', dummyUser);
        setStep(2);
        return;
      }

      const res = await authAPI.signup({
        fullName,
        email,
        mobile,
        password,
        college,
        department,
        year
      });

      login(res.data.token, res.data.user);
      setStep(2);
    } catch (err) {
      // If backend is unavailable, proceed to step 2 with mock context
      const dummyUser = { fullName, email, college, department, year };
      login('mock_jwt_token', dummyUser);
      setStep(2);
    } finally {
      setSubmitting(false);
    }
  };

  // Skill Management
  const toggleSkill = (skillName) => {
    const exists = selectedSkills.find(s => s.name === skillName);
    if (exists) {
      if (selectedSkills.length <= 3) {
        setError('Please select at least 3 skills for optimal AI matchmaking.');
        return;
      }
      const updated = selectedSkills.filter(s => s.name !== skillName);
      setSelectedSkills(updated);
      if (strongestSkill === skillName && updated.length > 0) {
        setStrongestSkill(updated[0].name);
      }
    } else {
      if (selectedSkills.length >= 10) {
        setError('You can select a maximum of 10 skills.');
        return;
      }
      setError('');
      setSelectedSkills([...selectedSkills, { name: skillName, level: 'Intermediate' }]);
    }
  };

  const updateSkillLevel = (skillName, newLevel) => {
    setSelectedSkills(selectedSkills.map(s => s.name === skillName ? { ...s, level: newLevel } : s));
  };

  // Project cards management
  const addProject = () => {
    if (projects.length >= 3) return;
    setProjects([...projects, { title: '', tech: '', description: '' }]);
  };

  const removeProject = (idx) => {
    setProjects(projects.filter((_, i) => i !== idx));
  };

  const updateProject = (idx, field, value) => {
    const updated = [...projects];
    updated[idx][field] = value;
    setProjects(updated);
  };

  // Step 2 Submission
  const handleStep2Submit = async (e) => {
    e.preventDefault();
    setError('');

    if (selectedSkills.length < 3) {
      setError('Select between 3 and 10 technical skills.');
      return;
    }

    setSubmitting(true);
    const profilePayload = {
      role,
      skills: selectedSkills,
      strongestSkill,
      interests,
      lookingFor,
      appearanceHint: appearanceHint.trim() || 'Wearing attendee badge near main area',
      funFact,
      projects: projects.filter(p => p.title.trim()),
      avatar,
      githubUrl,
      linkedinUrl
    };

    try {
      await authAPI.updateProfile(profilePayload);
      updateUser(profilePayload);
      completeOnboarding();
    } catch (err) {
      updateUser(profilePayload);
      completeOnboarding();
    } finally {
      setSubmitting(false);
    }
  };

  const completeOnboarding = () => {
    const pendingCode = localStorage.getItem('mv_pending_join');
    if (pendingCode) {
      localStorage.removeItem('mv_pending_join');
      eventAPI.joinEvent(pendingCode).catch(() => {});
    }
    navigate('/discover');
  };

  return (
    <div className="max-w-2xl mx-auto py-6">
      {/* Stepper Indicator */}
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === 1 ? 'bg-cyan-400 text-black shadow-cyanGlow' : 'bg-emerald-500 text-white'}`}>
            {step === 1 ? '1' : '✓'}
          </div>
          <span className={`text-xs font-semibold ${step === 1 ? 'text-white' : 'text-slate-400'}`}>Account Details</span>
        </div>

        <div className="flex-1 h-0.5 bg-slate-800 mx-4" />

        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === 2 ? 'bg-cyan-400 text-black shadow-cyanGlow' : 'bg-slate-800 text-slate-500'}`}>
            2
          </div>
          <span className={`text-xs font-semibold ${step === 2 ? 'text-white' : 'text-slate-500'}`}>Technology Profile</span>
        </div>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111c4a] via-[#0d1437] to-[#141039] border border-purple-500/30 shadow-glass">
        {error && (
          <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2 mb-6">
            <span>{error}</span>
          </div>
        )}

        {/* STEP 1: ACCOUNT DETAILS */}
        {step === 1 ? (
          <form onSubmit={handleStep1Submit} className="space-y-4">
            <div className="border-b border-purple-500/20 pb-4 mb-4">
              <h2 className="text-xl font-bold text-white">01 · Account Details</h2>
              <p className="text-xs text-slate-400">Takes less than 30 seconds</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jamie Parker"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">College or Company *</label>
                <input
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="Stanford / Microsoft"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email (Login ID) *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jamie@techverse.io"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Mobile Number (10 Digits) *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9876543210"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password *</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 8 characters"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Department (Optional)</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Computer Science"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Year (Optional)</label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                >
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                  <option value="Graduate">Graduate / Professional</option>
                </select>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/20 text-[11px] text-cyan-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>PII Protection: Your email & phone number are private and never shown to other attendees.</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-glow"
            >
              <span>Continue to Step 2: Skills Profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          /* STEP 2: TECHNOLOGY PROFILE */
          <form onSubmit={handleStep2Submit} className="space-y-6">
            <div className="border-b border-purple-500/20 pb-4 mb-4">
              <h2 className="text-xl font-bold text-white">02 · Technology Profile</h2>
              <p className="text-xs text-slate-400">Power your AI-driven matches & collaborative challenges</p>
            </div>

            {/* Avatar Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Select Avatar Preset:</label>
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {AVATAR_PRESETS.map((url, idx) => (
                  <img
                    key={idx}
                    src={url}
                    alt="avatar"
                    onClick={() => setAvatar(url)}
                    className={`w-12 h-12 rounded-2xl object-cover cursor-pointer border-2 transition ${avatar === url ? 'border-cyan-400 scale-105 shadow-cyanGlow' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  />
                ))}
              </div>
            </div>

            {/* Primary Role & Strongest Skill */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Primary Role *</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Full-stack">Full-stack</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Data">Data</option>
                  <option value="Mobile">Mobile</option>
                  <option value="DevOps">DevOps</option>
                  <option value="UI/UX">UI/UX</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Strongest Skill *</label>
                <select
                  value={strongestSkill}
                  onChange={(e) => setStrongestSkill(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                >
                  {selectedSkills.map((sk) => (
                    <option key={sk.name} value={sk.name}>{sk.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Multi-select Skills */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Select Technical Skills ({selectedSkills.length} selected · 3-10 required) *
                </label>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-2.5 rounded-2xl bg-black/30 border border-purple-500/20">
                {META_SKILLS.map((sk) => {
                  const isSelected = selectedSkills.some(s => s.name === sk);
                  return (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => toggleSkill(sk)}
                      className={`px-2.5 py-1 rounded-xl text-xs font-medium border transition flex items-center gap-1 ${
                        isSelected
                          ? 'bg-purple-600/40 border-purple-400 text-cyan-300'
                          : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {sk}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skill Proficiencies */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Skill Proficiency Rating:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto p-2 rounded-xl bg-black/20">
                {selectedSkills.map((sk) => (
                  <div key={sk.name} className="flex items-center justify-between p-2 rounded-lg bg-slate-900/50 border border-slate-800 text-xs">
                    <span className="font-medium text-slate-200">{sk.name}</span>
                    <select
                      value={sk.level}
                      onChange={(e) => updateSkillLevel(sk.name, e.target.value)}
                      className="bg-[#1b2455] border border-purple-500/30 rounded px-2 py-0.5 text-[11px] text-cyan-300"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Strong">Strong</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>

            {/* Appearance Hint & Fun Fact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Appearance Hint (Physical discovery in venue) *
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={appearanceHint}
                  onChange={(e) => setAppearanceHint(e.target.value)}
                  placeholder="e.g. Navy blue hoodie near main coffee bar"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Fun Fact (Used in People Challenges)
                </label>
                <input
                  type="text"
                  maxLength={180}
                  value={funFact}
                  onChange={(e) => setFunFact(e.target.value)}
                  placeholder="e.g. Built an open-source drone autopilot"
                  className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Repeatable Project Cards (Up to 3) */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-300">
                  Highlight Projects (Up to 3 cards)
                </label>
                {projects.length < 3 && (
                  <button
                    type="button"
                    onClick={addProject}
                    className="text-xs text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Project Card
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {projects.map((proj, pIdx) => (
                  <div key={pIdx} className="p-3 rounded-2xl bg-black/30 border border-purple-500/20 relative">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-purple-300">Project #{pIdx + 1}</span>
                      {projects.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeProject(pIdx)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Project Title (e.g. OpenCanvas)"
                        value={proj.title}
                        onChange={(e) => updateProject(pIdx, 'title', e.target.value)}
                        className="p-2 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Tech Used (e.g. React, WebSockets)"
                        value={proj.tech}
                        onChange={(e) => updateProject(pIdx, 'tech', e.target.value)}
                        className="p-2 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="One-line elevator description..."
                      value={proj.description}
                      onChange={(e) => updateProject(pIdx, 'description', e.target.value)}
                      className="w-full p-2 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-purple-500/20">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-glow flex items-center justify-center gap-2"
              >
                <span>{submitting ? 'Saving Profile...' : 'Complete Profile & Enter Meetup'}</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
