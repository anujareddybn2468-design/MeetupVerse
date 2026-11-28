import React from 'react';
import { BADGE_DEFINITIONS } from '../../utils/constants';

export const RankRow = ({ entry, isCurrentUser }) => {
  const { rank, user, points, level, levelTitle } = entry;
  const isLegend = points >= 500;

  return (
    <div
      className={`flex items-center justify-between p-3 sm:p-4 rounded-2xl transition border ${
        isCurrentUser
          ? 'bg-purple-900/30 border-cyan-400 shadow-cyanGlow'
          : rank === 1
          ? 'bg-gradient-to-r from-amber-500/15 to-transparent border-amber-500/40'
          : rank === 2
          ? 'bg-gradient-to-r from-slate-400/15 to-transparent border-slate-400/30'
          : rank === 3
          ? 'bg-gradient-to-r from-amber-700/15 to-transparent border-amber-700/30'
          : 'bg-[#111c4a]/50 border-purple-500/20 hover:border-purple-500/40'
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Rank Number */}
        <div
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm ${
            rank === 1
              ? 'bg-amber-400 text-black font-extrabold shadow-glow'
              : rank === 2
              ? 'bg-slate-300 text-black'
              : rank === 3
              ? 'bg-amber-700 text-white'
              : 'bg-slate-800 text-slate-300'
          }`}
        >
          {rank}
        </div>

        {/* Avatar */}
        <div className={`relative w-10 h-10 rounded-full overflow-hidden shrink-0 ${isLegend ? 'legend-gold-frame' : 'border border-purple-400/40'}`}>
          <img
            src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
            alt={user.fullName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* User Details */}
        <div>
          <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-1.5">
            <span>{user.fullName}</span>
            {isCurrentUser && <span className="text-[10px] text-cyan-300 font-normal">(You)</span>}
          </div>
          <div className="text-[11px] text-purple-300">
            {user.role} • <span className="text-slate-400">{user.college || "Independent"}</span>
          </div>
        </div>
      </div>

      {/* Points & Level */}
      <div className="text-right">
        <div className="font-mono text-base sm:text-lg font-black text-cyan-300 leading-none">
          {points} <span className="text-[10px] font-sans font-normal text-slate-400">pts</span>
        </div>
        <div className="text-[10px] font-semibold text-purple-400 mt-1">
          Lvl {level} · {levelTitle}
        </div>
      </div>
    </div>
  );
};
