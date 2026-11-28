import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { BADGE_DEFINITIONS, LEVEL_TIERS } from '../utils/constants';
import { calculateLevel } from '../utils/scoring';
import { userAPI } from '../api/services';
import { Award, Zap, Users, Swords, Layers, ShieldCheck, Trophy, Sparkles, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [history, setHistory] = useState([
    { id: 1, title: "Caesar's Cipher Vault", partner: "Elena Rostova", partnerRole: "AI/ML", pointsEarned: 35, date: "Just now" },
    { id: 2, title: "Founder Trivia Duel", partner: "Liam Chen", partnerRole: "Full-stack", pointsEarned: 25, date: "15 mins ago" },
    { id: 3, title: "Bitwise Mask Enigma", partner: "Devon Zhang", partnerRole: "DevOps", pointsEarned: 45, date: "45 mins ago" }
  ]);

  const points = user?.points || 175;
  const levelInfo = calculateLevel(points);
  const userBadges = user?.badges || ["first_contact", "social_butterfly", "code_breaker"];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Profile & Level Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#111c4a] via-[#0d1437] to-[#141039] border shadow-glass relative ${levelInfo.isLegend ? 'border-amber-400 legend-gold-frame' : 'border-purple-500/30'}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className={`relative w-20 h-20 rounded-3xl overflow-hidden shrink-0 ${levelInfo.isLegend ? 'border-2 border-amber-400' : 'border border-purple-400/50'}`}>
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
                alt={user?.fullName}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">{user?.fullName || "Jamie Parker"}</h1>
                {levelInfo.isLegend && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400 text-amber-300 text-[10px] font-extrabold uppercase">
                    ⭐ LEGEND
                  </span>
                )}
              </div>
              <div className="text-xs text-purple-300 font-medium">
                {user?.role} • {user?.college || "Independent"}
              </div>
              <div className="text-xs text-slate-400 mt-1 italic">
                "{user?.appearanceHint || 'Wearing attendee badge'}"
              </div>
            </div>
          </div>

          {/* Points & Level Box */}
          <div className="w-full sm:w-auto p-4 rounded-2xl bg-black/40 border border-purple-500/30 text-right">
            <div className="text-xs text-slate-400 font-medium">Total Event Points</div>
            <div className="text-3xl font-mono font-black text-cyan-300">{points} <span className="text-xs text-slate-400 font-normal">pts</span></div>
            <div className="text-xs font-bold text-purple-400 mt-0.5">
              Level {levelInfo.level} · {levelInfo.title}
            </div>
          </div>
        </div>

        {/* Level Progress Bar */}
        <div className="mt-6 pt-5 border-t border-purple-500/20">
          <div className="flex justify-between items-center text-xs mb-2">
            <span className="text-slate-300 font-medium">
              Progress to {levelInfo.level < 5 ? `Level ${levelInfo.level + 1}` : 'Maximum Level'}
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              {levelInfo.level < 5 ? `${points} / ${levelInfo.nextPoints} pts (${levelInfo.progress}%)` : 'LEGEND ACHIEVED'}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-900 border border-slate-700/80 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full transition-all duration-500"
              style={{ width: `${levelInfo.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Networking & Stats Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#111c4a]/60 border border-purple-500/20 text-center">
          <Swords className="w-5 h-5 text-purple-400 mx-auto mb-1.5" />
          <div className="text-xl font-bold font-mono text-white">4</div>
          <div className="text-[11px] text-slate-400">Solved Challenges</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111c4a]/60 border border-cyan-500/20 text-center">
          <Users className="w-5 h-5 text-cyan-400 mx-auto mb-1.5" />
          <div className="text-xl font-bold font-mono text-white">4</div>
          <div className="text-[11px] text-slate-400">Distinct Partners</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111c4a]/60 border border-amber-500/20 text-center">
          <Award className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
          <div className="text-xl font-bold font-mono text-white">{userBadges.length} / 8</div>
          <div className="text-[11px] text-slate-400">Badges Unlocked</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111c4a]/60 border border-emerald-500/20 text-center">
          <Trophy className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
          <div className="text-xl font-bold font-mono text-white">#4</div>
          <div className="text-[11px] text-slate-400">Current Rank</div>
        </div>
      </div>

      {/* 8-Badge Showcase Grid */}
      <div className="p-6 rounded-3xl bg-[#111c4a]/50 border border-purple-500/20 shadow-glass">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">8 Unlockable Badges</h2>
          </div>
          <span className="text-xs text-slate-400">{userBadges.length} completed</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BADGE_DEFINITIONS.map((b) => {
            const isUnlocked = userBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`p-3.5 rounded-2xl border text-center transition flex flex-col justify-between ${
                  isUnlocked
                    ? 'bg-gradient-to-b from-purple-900/30 to-black/40 border-amber-400/40 shadow-glow'
                    : 'bg-black/20 border-slate-800 opacity-40'
                }`}
              >
                <div className="text-2xl mb-1.5">{isUnlocked ? '🏆' : '🔒'}</div>
                <div>
                  <div className={`text-xs font-bold leading-tight ${isUnlocked ? 'text-white' : 'text-slate-400'}`}>
                    {b.name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 leading-snug">
                    {b.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Points Ledger & Recent Activity */}
      <div className="p-6 rounded-3xl bg-[#111c4a]/50 border border-purple-500/20 shadow-glass">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-cyan-400" />
          <h2 className="text-base font-bold text-white">Personal Points Ledger</h2>
        </div>

        <div className="space-y-2.5">
          {history.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 rounded-2xl bg-black/30 border border-slate-800 text-xs">
              <div>
                <div className="font-bold text-white">{item.title}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Partnered with <span className="text-purple-300 font-medium">{item.partner}</span> ({item.partnerRole}) • {item.date}
                </div>
              </div>
              <div className="font-mono text-sm font-bold text-emerald-400">
                +{item.pointsEarned} pts
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
