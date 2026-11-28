import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Star, Zap, Award, Clock, Users, BarChart2, Edit3, ExternalLink, Github, Linkedin, Globe } from 'lucide-react';
import { userAPI, authAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { calculateLevel } from '../utils/scoring';
import { BADGE_DEFINITIONS, LEVEL_TIERS } from '../utils/constants';
import { MOCK_HISTORY } from '../mocks/mockData';

export default function DashboardPage() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (import.meta.env.VITE_USE_MOCKS === 'true') {
          await new Promise(r => setTimeout(r, 400));
          setHistory(MOCK_HISTORY);
        } else {
          const res = await userAPI.getHistory();
          setHistory(res.data.history || []);
        }
      } catch {}
      finally { setLoading(false); }
    };
    load();
  }, []);

  const pts = user?.points || 0;
  const lvlData = calculateLevel(pts);
  const isLegend = lvlData.isLegend;
  const earnedBadges = new Set(user?.badges || []);
  const distinctPartners = user?.distinctPartners || 0;
  const completedChallenges = user?.completedChallenges || 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <BarChart2 className="w-6 h-6 text-purple-400" /> Dashboard
        </h1>
        <Link to="/profile" className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5">
          <Edit3 className="w-3.5 h-3.5" /> Edit Profile
        </Link>
      </div>

      {/* Profile Card */}
      <div className={`glass-card p-6 flex flex-col sm:flex-row gap-5 items-start ${isLegend ? 'border-gold/40 shadow-[0_0_30px_rgba(251,191,36,0.2)]' : ''}`}>
        <div className={`relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 ${isLegend ? 'legend-gold-frame' : 'border-purple-500/40'}`}>
          <img src={user?.avatar} alt={user?.fullName} className="w-full h-full object-cover" />
          {isLegend && (
            <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-gold rounded-full flex items-center justify-center text-xs">👑</div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
            <div>
              <h2 className="text-xl font-extrabold text-white leading-tight">{user?.fullName}</h2>
              <p className="text-sm text-purple-300 font-medium">{user?.role} · {user?.college}</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold border ${isLegend ? 'bg-gold/15 border-gold/40 text-gold' : 'bg-purple-600/20 border-purple-500/40 text-purple-200'}`}>
              Lv.{lvlData.level} {lvlData.title}
            </div>
          </div>

          {/* Points + Progress */}
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
              <span>{pts} / {lvlData.nextPoints} pts</span>
              {!isLegend && <span>{lvlData.progress}% to Lv.{lvlData.level + 1}</span>}
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${isLegend ? 'bg-gradient-to-r from-gold to-amber-400 w-full' : 'bg-gradient-to-r from-purple-500 to-cyan-400'}`}
                style={{ width: isLegend ? '100%' : `${lvlData.progress}%` }}
              />
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-2">
            {user?.github && <a href={user.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition"><Github className="w-3.5 h-3.5" /> GitHub</a>}
            {user?.linkedin && <a href={user.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-slate-400 hover:text-blue-400 transition"><Linkedin className="w-3.5 h-3.5" /> LinkedIn</a>}
            {user?.portfolio && <a href={user.portfolio} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition"><Globe className="w-3.5 h-3.5" /> Portfolio</a>}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: Trophy, val: pts, label: 'Total Points',   color: 'text-gold' },
          { icon: Zap,    val: `Lv.${lvlData.level}`, label: 'Current Level', color: 'text-purple-400' },
          { icon: Users,  val: distinctPartners, label: 'Partners Met',  color: 'text-cyan-400' },
          { icon: Star,   val: completedChallenges, label: 'Challenges Done', color: 'text-green-400' },
        ].map(({ icon: Icon, val, label, color }) => (
          <div key={label} className="glass-card p-4 text-center">
            <Icon className={`w-6 h-6 mx-auto mb-2 ${color}`} />
            <div className="text-xl font-extrabold text-white">{val}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Award className="w-4 h-4 text-gold" /> Badges
        </h3>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {BADGE_DEFINITIONS.map(badge => {
            const earned = earnedBadges.has(badge.id);
            return (
              <div key={badge.id} title={badge.desc} className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition ${earned ? 'opacity-100' : 'opacity-25 grayscale'}`}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center text-white text-lg shadow-glow`}>
                  {badge.icon === 'Sparkles' ? '✨' : badge.icon === 'Users' ? '👥' : badge.icon === 'Layers' ? '🧱' : badge.icon === 'Terminal' ? '💻' : badge.icon === 'Brain' ? '🧠' : badge.icon === 'Zap' ? '⚡' : badge.icon === 'Compass' ? '🧭' : '🏆'}
                </div>
                <span className="text-[9px] text-slate-400 text-center leading-tight font-medium">{badge.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Points Ledger */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" /> Recent Activity
        </h3>
        {loading ? (
          <div className="text-center py-8 text-slate-400 text-sm animate-pulse">Loading history…</div>
        ) : history.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-sm">No activity yet. Complete your first challenge!</div>
        ) : (
          <div className="space-y-2 max-h-72 overflow-y-auto scrollbar-hide">
            {history.map((entry, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{entry.description}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{new Date(entry.createdAt).toLocaleString()}</p>
                </div>
                <div className={`text-sm font-bold ml-3 shrink-0 ${entry.points >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {entry.points >= 0 ? '+' : ''}{entry.points} pts
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Projects */}
      {user?.projects?.length > 0 && (
        <div className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">🚀 Projects</h3>
          <div className="space-y-3">
            {user.projects.map((proj, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-semibold text-white text-sm mb-1">{proj.title}</div>
                <div className="text-xs text-cyan-300/80 mb-1.5 font-mono">{proj.tech}</div>
                <div className="text-xs text-slate-400">{proj.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
