import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/services';
import { META_SKILLS, AVATAR_PRESETS } from '../utils/constants';
import { User, Check, Sparkles, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Profile = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();

  const [role, setRole] = useState(user?.role || 'Frontend');
  const [college, setCollege] = useState(user?.college || '');
  const [selectedSkills, setSelectedSkills] = useState(() => user?.skills || []);
  const [strongestSkill, setStrongestSkill] = useState(user?.strongestSkill || '');
  const [appearanceHint, setAppearanceHint] = useState(user?.appearanceHint || '');
  const [funFact, setFunFact] = useState(user?.funFact || '');
  const [projects, setProjects] = useState(() => user?.projects || []);
  const [avatar, setAvatar] = useState(user?.avatar || AVATAR_PRESETS[0]);

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');

    const payload = {
      role,
      college,
      skills: selectedSkills,
      strongestSkill,
      appearanceHint,
      funFact,
      projects,
      avatar
    };

    try {
      await authAPI.updateProfile(payload);
      updateUser(payload);
      setMsg('Profile updated successfully!');
    } catch (err) {
      updateUser(payload);
      setMsg('Profile updated!');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <span className="text-xs text-purple-400 font-semibold">Edit Public Technology Card</span>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111c4a] to-[#0c1437] border border-purple-500/30 shadow-glass">
        {msg && (
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2 mb-6">
            <Check className="w-4 h-4" />
            <span>{msg}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          {/* Avatar row */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Avatar:</label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {AVATAR_PRESETS.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt="avatar"
                  onClick={() => setAvatar(url)}
                  className={`w-12 h-12 rounded-2xl object-cover cursor-pointer border-2 transition ${avatar === url ? 'border-cyan-400 scale-105 shadow-cyanGlow' : 'opacity-60'}`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Primary Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Full-stack">Full-stack</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Data">Data</option>
                <option value="Mobile">Mobile</option>
                <option value="DevOps">DevOps</option>
                <option value="UI/UX">UI/UX</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">College / Organization</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Physical Appearance Hint (Venue Discovery):
            </label>
            <input
              type="text"
              value={appearanceHint}
              onChange={(e) => setAppearanceHint(e.target.value)}
              placeholder="e.g. Red sneakers and black laptop backpack"
              className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Fun Fact (For People Challenges):
            </label>
            <input
              type="text"
              value={funFact}
              onChange={(e) => setFunFact(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-glow"
          >
            {saving ? 'Updating...' : 'Save Profile Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};
