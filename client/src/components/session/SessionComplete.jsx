import React from 'react';
import { CheckCircle2, Trophy, Zap, Users, ArrowLeft, Star } from 'lucide-react';

export const SessionComplete = ({ session, onReturn }) => {
  const result = session?.result || {};
  const badges = session?.earnedBadges || [];

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-b from-[#0d1c3b] to-[#070e28] border border-green-500/30 shadow-glass text-center space-y-5">
      {/* Success animation */}
      <div className="relative w-24 h-24 mx-auto">
        <div className="absolute inset-0 rounded-full bg-green-500/20 animate-ping" />
        <div className="relative w-full h-full rounded-full bg-green-500/20 border-2 border-green-400 flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-green-400" />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold text-white">Challenge Complete!</h2>
        <p className="text-sm text-slate-400 mt-1">Great teamwork! Points have been recorded.</p>
      </div>

      {/* Points Breakdown */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700 text-left space-y-2.5">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Points Breakdown</div>
        {[
          { label: 'Base Points',      val: result.basePoints,       color: 'text-white' },
          { label: 'Speed Bonus',      val: result.speedBonus,       color: 'text-cyan-400', prefix: '+' },
          { label: 'New Partner',      val: result.newPartnerBonus,  color: 'text-purple-400', prefix: '+' },
          { label: 'Cross-Role',       val: result.crossRoleBonus,   color: 'text-blue-400', prefix: '+' },
          { label: 'Hint Penalty',     val: result.hintPenalty ? -result.hintPenalty : 0, color: 'text-red-400', prefix: '' },
        ].map(({ label, val, color, prefix }) => val ? (
          <div key={label} className="flex items-center justify-between text-sm">
            <span className="text-slate-300">{label}</span>
            <span className={`font-bold ${color}`}>{prefix}{val} pts</span>
          </div>
        ) : null)}
        <div className="pt-2.5 mt-2 border-t border-slate-700 flex items-center justify-between">
          <span className="font-bold text-white text-base">Total Earned</span>
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-gold" />
            <span className="text-xl font-extrabold text-gold">{result.totalPoints || 0} pts</span>
          </div>
        </div>
      </div>

      {/* Badges */}
      {badges.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">🏅 Badges Unlocked!</div>
          <div className="flex justify-center gap-3 flex-wrap">
            {badges.map(badge => (
              <div key={badge.id} className="text-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl mx-auto mb-1 shadow-glow badge-glow">
                  ⭐
                </div>
                <span className="text-[10px] text-amber-300">{badge.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <button onClick={onReturn} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
        <ArrowLeft className="w-4 h-4" /> Back to Challenges
      </button>
    </div>
  );
};
