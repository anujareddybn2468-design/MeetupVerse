import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit3, Save, AlertCircle, CheckCircle2, Loader2, Trash2, Plus } from 'lucide-react';
import { authAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { META_SKILLS, META_ROLES, META_INTERESTS, LOOKING_FOR_OPTIONS, AVATAR_URLS } from '../utils/constants';

const PROFICIENCY_LEVELS = ['Beginner', 'Intermediate', 'Strong'];

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    college: user?.college || '',
    department: user?.department || '',
    year: user?.year || '',
    role: user?.role || '',
    skills: user?.skills || [],
    strongestSkill: user?.strongestSkill || '',
    interests: user?.interests || [],
    lookingFor: user?.lookingFor || [],
    projects: user?.projects || [],
    appearanceHint: user?.appearanceHint || '',
    funFact: user?.funFact || '',
    avatar: user?.avatar || AVATAR_URLS[0],
    github: user?.github || '',
    linkedin: user?.linkedin || '',
    portfolio: user?.portfolio || '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const toggleSkill = (name) => {
    setForm(prev => {
      const exists = prev.skills.find(s => s.name === name);
      if (exists) return { ...prev, skills: prev.skills.filter(s => s.name !== name), strongestSkill: prev.strongestSkill === name ? '' : prev.strongestSkill };
      if (prev.skills.length >= 10) return prev;
      return { ...prev, skills: [...prev.skills, { name, level: 'Intermediate' }] };
    });
  };

  const updateSkillLevel = (name, level) => {
    setForm(prev => ({ ...prev, skills: prev.skills.map(s => s.name === name ? { ...s, level } : s) }));
  };

  const toggleInterest = (interest) => {
    setForm(prev => {
      const has = prev.interests.includes(interest);
      if (!has && prev.interests.length >= 5) return prev;
      return { ...prev, interests: has ? prev.interests.filter(i => i !== interest) : [...prev.interests, interest] };
    });
  };

  const handleSave = async () => {
    setError('');
    setSuccess(false);
    if (!form.role) { setError('Primary role is required.'); return; }
    if (!form.skills.length) { setError('Select at least one skill.'); return; }
    setLoading(true);
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') {
        const res = await authAPI.updateProfile(form);
        updateUser(res.data.user);
      } else {
        updateUser(form);
      }
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message || 'Failed to save profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Edit3 className="w-5 h-5 text-purple-400" /> Edit Profile
        </h1>
        <button
          onClick={handleSave}
          disabled={loading}
          className="btn-primary text-sm py-2.5 flex items-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {loading ? 'Saving…' : 'Save Changes'}
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> {error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-green-500/15 border border-green-500/30 text-green-300 text-sm">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> Profile saved successfully!
        </div>
      )}

      {/* Avatar */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-3">Avatar</h3>
        <div className="flex gap-3 flex-wrap">
          {AVATAR_URLS.map((url, i) => (
            <button
              key={i}
              onClick={() => setForm(p => ({ ...p, avatar: url }))}
              className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition ${form.avatar === url ? 'border-cyan-400 ring-2 ring-cyan-400/40' : 'border-slate-700 hover:border-purple-500'}`}
            >
              <img src={url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Basic Info */}
      <div className="glass-card p-5 space-y-4">
        <h3 className="text-sm font-bold text-white">Basic Info</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
            <input value={form.fullName} onChange={e => setForm(p => ({ ...p, fullName: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">College / Company</label>
            <input value={form.college} onChange={e => setForm(p => ({ ...p, college: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Department</label>
            <input value={form.department} onChange={e => setForm(p => ({ ...p, department: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Year / Position</label>
            <input value={form.year} onChange={e => setForm(p => ({ ...p, year: e.target.value }))} className="input-field" />
          </div>
        </div>
      </div>

      {/* Tech Profile */}
      <div className="glass-card p-5 space-y-5">
        <h3 className="text-sm font-bold text-white">Technology Profile</h3>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Primary Role</label>
          <div className="flex flex-wrap gap-2">
            {META_ROLES.map(role => (
              <button key={role} onClick={() => setForm(p => ({ ...p, role }))} type="button"
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${form.role === role ? 'bg-purple-600/40 border-purple-400 text-white' : 'border-slate-700 text-slate-400 hover:border-purple-500'}`}
              >{role}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Skills</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {META_SKILLS.map(skill => {
              const sel = form.skills.find(s => s.name === skill);
              return (
                <button key={skill} onClick={() => toggleSkill(skill)} type="button"
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${sel ? 'bg-cyan-600/30 border-cyan-400 text-cyan-200' : 'border-slate-700 text-slate-400 hover:border-cyan-500'}`}
                >{skill}</button>
              );
            })}
          </div>
          {form.skills.map(sk => (
            <div key={sk.name} className="flex items-center gap-3 p-2 rounded-xl bg-slate-900/60 border border-slate-800 mb-2">
              <span className="text-xs font-semibold text-cyan-300 flex-1">{sk.name}</span>
              <div className="flex gap-1">
                {PROFICIENCY_LEVELS.map(lvl => (
                  <button key={lvl} onClick={() => updateSkillLevel(sk.name, lvl)} type="button"
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-medium transition ${sk.level === lvl ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                  >{lvl[0]}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        {form.skills.length > 0 && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Strongest Skill</label>
            <select value={form.strongestSkill} onChange={e => setForm(p => ({ ...p, strongestSkill: e.target.value }))} className="input-field">
              <option value="">Select…</option>
              {form.skills.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
            </select>
          </div>
        )}
      </div>

      {/* Appearance + Fun Fact */}
      <div className="glass-card p-5 space-y-4">
        <h3 className="text-sm font-bold text-white">Discovery Info</h3>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Appearance Hint</label>
          <input value={form.appearanceHint} onChange={e => setForm(p => ({ ...p, appearanceHint: e.target.value }))} placeholder="'Wearing a blue hoodie near the coffee station'" className="input-field" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Fun Fact</label>
          <input value={form.funFact} onChange={e => setForm(p => ({ ...p, funFact: e.target.value }))} className="input-field" />
        </div>
      </div>

      {/* Links */}
      <div className="glass-card p-5 space-y-4">
        <h3 className="text-sm font-bold text-white">Links</h3>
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
    </div>
  );
}
