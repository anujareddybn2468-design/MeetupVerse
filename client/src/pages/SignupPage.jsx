import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Zap, User, Mail, Phone, Lock, Building, ChevronRight, ChevronLeft,
  Code, Eye, EyeOff, AlertCircle, CheckCircle2, Plus, Trash2
} from 'lucide-react';
import { authAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { META_SKILLS, META_ROLES, META_INTERESTS, LOOKING_FOR_OPTIONS, AVATAR_URLS } from '../utils/constants';

const PROFICIENCY_LEVELS = ['Beginner', 'Intermediate', 'Strong'];
const STEP_TITLES = ['Account Details', 'Technology Profile'];

// ---- Step 1 ----
function Step1({ form, onChange, errors }) {
  const [showPass, setShowPass] = useState(false);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name *</label>
          <input name="fullName" value={form.fullName} onChange={onChange} placeholder="Jamie Parker" className="input-field" required />
          {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address *</label>
          <input name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" className="input-field" required />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Mobile Number *</label>
          <input name="mobile" type="tel" value={form.mobile} onChange={onChange} placeholder="+91 9876543210" className="input-field" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password *</label>
          <div className="relative">
            <input name="password" type={showPass ? 'text' : 'password'} value={form.password} onChange={onChange} placeholder="Min. 8 characters" className="input-field pr-10" required minLength={8} />
            <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">College / Company *</label>
          <input name="college" value={form.college} onChange={onChange} placeholder="MIT / Acme Corp" className="input-field" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Department (optional)</label>
          <input name="department" value={form.department} onChange={onChange} placeholder="Computer Science" className="input-field" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Year / Position (optional)</label>
          <input name="year" value={form.year} onChange={onChange} placeholder="Senior / Lead Engineer" className="input-field" />
        </div>
      </div>
    </div>
  );
}

// ---- Step 2 ----
function Step2({ form, setForm }) {
  const toggleSkill = (name) => {
    setForm(prev => {
      const exists = prev.skills.find(s => s.name === name);
      if (exists) {
        const updated = prev.skills.filter(s => s.name !== name);
        return { ...prev, skills: updated, strongestSkill: prev.strongestSkill === name ? '' : prev.strongestSkill };
      }
      if (prev.skills.length >= 10) return prev;
      return { ...prev, skills: [...prev.skills, { name, level: 'Intermediate' }] };
    });
  };

  const updateSkillLevel = (name, level) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.name === name ? { ...s, level } : s)
    }));
  };

  const toggleInterest = (interest) => {
    setForm(prev => {
      const has = prev.interests.includes(interest);
      if (!has && prev.interests.length >= 5) return prev;
      return { ...prev, interests: has ? prev.interests.filter(i => i !== interest) : [...prev.interests, interest] };
    });
  };

  const toggleLookingFor = (item) => {
    setForm(prev => {
      const has = prev.lookingFor.includes(item);
      return { ...prev, lookingFor: has ? prev.lookingFor.filter(i => i !== item) : [...prev.lookingFor, item] };
    });
  };

  const addProject = () => {
    if (form.projects.length >= 3) return;
    setForm(prev => ({ ...prev, projects: [...prev.projects, { title: '', tech: '', description: '' }] }));
  };

  const updateProject = (idx, field, value) => {
    setForm(prev => {
      const updated = [...prev.projects];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, projects: updated };
    });
  };

  const removeProject = (idx) => setForm(prev => ({ ...prev, projects: prev.projects.filter((_, i) => i !== idx) }));

  return (
    <div className="space-y-6">
      {/* Primary Role */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Primary Role *</label>
        <div className="flex flex-wrap gap-2">
          {META_ROLES.map(role => (
            <button
              key={role}
              type="button"
              onClick={() => setForm(p => ({ ...p, role }))}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${form.role === role ? 'bg-purple-600/40 border-purple-400 text-white' : 'border-slate-700 text-slate-400 hover:border-purple-500 hover:text-slate-200'}`}
            >{role}</button>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Skills (up to 10) *</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {META_SKILLS.map(skill => {
            const sel = form.skills.find(s => s.name === skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${sel ? 'bg-cyan-600/30 border-cyan-400 text-cyan-200' : 'border-slate-700 text-slate-400 hover:border-cyan-500'}`}
              >{skill}</button>
            );
          })}
        </div>

        {/* Proficiency for selected skills */}
        {form.skills.length > 0 && (
          <div className="space-y-2">
            {form.skills.map(sk => (
              <div key={sk.name} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-xs font-semibold text-cyan-300 flex-1">{sk.name}</span>
                <div className="flex gap-1">
                  {PROFICIENCY_LEVELS.map(lvl => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => updateSkillLevel(sk.name, lvl)}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-medium transition ${sk.level === lvl ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                    >{lvl[0]}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Strongest Skill */}
      {form.skills.length > 0 && (
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Strongest Skill *</label>
          <select value={form.strongestSkill} onChange={e => setForm(p => ({ ...p, strongestSkill: e.target.value }))} className="input-field">
            <option value="">Select your top skill…</option>
            {form.skills.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
          </select>
        </div>
      )}

      {/* Interests */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Interests (up to 5)</label>
        <div className="flex flex-wrap gap-2">
          {META_INTERESTS.map(interest => (
            <button
              key={interest}
              type="button"
              onClick={() => toggleInterest(interest)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${form.interests.includes(interest) ? 'bg-indigo-600/30 border-indigo-400 text-indigo-200' : 'border-slate-700 text-slate-400 hover:border-indigo-500'}`}
            >{interest}</button>
          ))}
        </div>
      </div>

      {/* Looking For */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Looking For</label>
        <div className="flex flex-wrap gap-2">
          {LOOKING_FOR_OPTIONS.map(opt => (
            <button
              key={opt}
              type="button"
              onClick={() => toggleLookingFor(opt)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${form.lookingFor.includes(opt) ? 'bg-green-600/30 border-green-400 text-green-200' : 'border-slate-700 text-slate-400 hover:border-green-500'}`}
            >{opt}</button>
          ))}
        </div>
      </div>

      {/* Avatar */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Choose Avatar</label>
        <div className="flex gap-3 flex-wrap">
          {AVATAR_URLS.map((url, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setForm(p => ({ ...p, avatar: url }))}
              className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition ${form.avatar === url ? 'border-cyan-400 ring-2 ring-cyan-400/40' : 'border-slate-700 hover:border-purple-500'}`}
            >
              <img src={url} alt={`Avatar ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-slate-300">Projects (up to 3)</label>
          {form.projects.length < 3 && (
            <button type="button" onClick={addProject} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition">
              <Plus className="w-3.5 h-3.5" /> Add Project
            </button>
          )}
        </div>
        {form.projects.map((proj, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 mb-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">Project {idx + 1}</span>
              <button type="button" onClick={() => removeProject(idx)} className="text-red-400 hover:text-red-300 transition">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <input value={proj.title} onChange={e => updateProject(idx, 'title', e.target.value)} placeholder="Project Title" className="input-field text-xs" />
            <input value={proj.tech} onChange={e => updateProject(idx, 'tech', e.target.value)} placeholder="Tech Stack (e.g. React, Node.js)" className="input-field text-xs" />
            <textarea value={proj.description} onChange={e => updateProject(idx, 'description', e.target.value)} placeholder="Short description…" rows={2} className="input-field text-xs resize-none" />
          </div>
        ))}
      </div>

      {/* Appearance Hint */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Appearance Hint (helps partners find you) *</label>
        <input
          value={form.appearanceHint}
          onChange={e => setForm(p => ({ ...p, appearanceHint: e.target.value }))}
          placeholder="e.g. 'Wearing a blue hoodie near the coffee station'"
          className="input-field"
          required
        />
      </div>

      {/* Fun Fact */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Fun Fact (optional)</label>
        <input
          value={form.funFact}
          onChange={e => setForm(p => ({ ...p, funFact: e.target.value }))}
          placeholder="e.g. 'Won 2 hackathons and built my first npm package at 17'"
          className="input-field"
        />
      </div>

      {/* Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">GitHub</label>
          <input value={form.github} onChange={e => setForm(p => ({ ...p, github: e.target.value }))} placeholder="github.com/you" className="input-field text-xs" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">LinkedIn</label>
          <input value={form.linkedin} onChange={e => setForm(p => ({ ...p, linkedin: e.target.value }))} placeholder="linkedin.com/in/you" className="input-field text-xs" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Portfolio</label>
          <input value={form.portfolio} onChange={e => setForm(p => ({ ...p, portfolio: e.target.value }))} placeholder="yoursite.dev" className="input-field text-xs" />
        </div>
      </div>
    </div>
  );
}

// ---- Main Page ----
export default function SignupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  const [step, setStep] = useState(searchParams.get('step') === '2' ? 1 : 0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    // Step 1
    fullName: '', email: '', mobile: '', password: '', college: '', department: '', year: '',
    // Step 2
    role: '', skills: [], strongestSkill: '', interests: [], lookingFor: [],
    projects: [], appearanceHint: '', funFact: '',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    github: '', linkedin: '', portfolio: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: '' }));
  };

  const validateStep1 = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email.';
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    if (!form.role) { setError('Please select your primary role.'); return false; }
    if (form.skills.length < 1) { setError('Please select at least one skill.'); return false; }
    if (!form.strongestSkill) { setError('Please select your strongest skill.'); return false; }
    if (!form.appearanceHint.trim()) { setError('Please add an appearance hint so partners can find you.'); return false; }
    return true;
  };

  const handleNext = () => {
    if (step === 0 && validateStep1()) { setError(''); setStep(1); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validateStep2()) return;
    setLoading(true);
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        const { MOCK_USER } = await import('../mocks/mockData');
        login('mock_token_123', { ...MOCK_USER, ...form });
        navigate('/discover');
        return;
      }
      const res = await authAPI.signup(form);
      login(res.data.token, res.data.user);
      navigate('/discover');
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-2xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-glow">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold gradient-text">MeetupVerse</span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Create Your Profile</h1>
          <p className="text-sm text-slate-400 mt-1">Step {step + 1} of 2 — {STEP_TITLES[step]}</p>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-7">
          {STEP_TITLES.map((_, i) => (
            <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i <= step ? 'bg-gradient-to-r from-purple-500 to-cyan-400' : 'bg-slate-800'}`} />
          ))}
        </div>

        <div className="glass-card p-7">
          {error && (
            <div className="mb-5 flex items-start gap-2.5 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> <span>{error}</span>
            </div>
          )}

          <form onSubmit={step === 1 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
            {step === 0 ? (
              <Step1 form={form} onChange={handleChange} errors={errors} />
            ) : (
              <Step2 form={form} setForm={setForm} />
            )}

            <div className="flex gap-3 mt-7">
              {step > 0 && (
                <button type="button" onClick={() => setStep(0)} className="btn-secondary flex items-center gap-2">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2 py-3"
              >
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Creating Profile…</>
                ) : step === 0 ? (
                  <>Continue <ChevronRight className="w-4 h-4" /></>
                ) : (
                  <>Create Account <CheckCircle2 className="w-4 h-4" /></>
                )}
              </button>
            </div>
          </form>
        </div>

        <p className="text-center text-sm text-slate-400 mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-cyan-400 font-semibold hover:text-cyan-300 transition">Log In</Link>
        </p>
      </div>
    </div>
  );
}
