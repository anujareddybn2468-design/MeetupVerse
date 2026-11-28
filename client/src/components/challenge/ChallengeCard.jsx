import React from 'react';
import { Swords, Lock, Loader2, Zap } from 'lucide-react';

const DIFF_STYLES = {
  Easy:   { bg: 'bg-green-500/15 border-green-500/30 text-green-300', pts: 10 },
  Medium: { bg: 'bg-amber-500/15 border-amber-500/30 text-amber-300', pts: 20 },
  Hard:   { bg: 'bg-red-500/15 border-red-500/30 text-red-300',       pts: 40 },
};

const CAT_ICONS = {
  'Logic & Puzzles': '🧩',
  'Coding & Tech':   '💻',
  'Split Trivia':    '🎯',
  'People':          '👥',
  'Venue Hunt':      '🗺️',
  'Creative / Photo': '📸',
};

const UNLOCK_LEVEL = {
  'Logic & Puzzles': 1,
  'Split Trivia':    1,
  'Coding & Tech':   2,
  'People':          2,
  'Venue Hunt':      3,
  'Creative / Photo': 4,
};

export function ChallengeCard({ challenge, userLevel, onCreateInvite, creating, disabled }) {
  const diff = DIFF_STYLES[challenge.difficulty] || DIFF_STYLES.Easy;
  const reqLevel = challenge.unlockLevel || UNLOCK_LEVEL[challenge.category] || 1;
  const locked = userLevel < reqLevel;

  return (
    <div className={`glass-card p-5 flex flex-col gap-4 transition ${locked ? 'opacity-60' : 'hover:border-purple-500/40'}`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-lg">{CAT_ICONS[challenge.category] || '🎮'}</span>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{challenge.category}</span>
          </div>
          <h3 className="font-bold text-white text-base leading-snug">{challenge.title}</h3>
        </div>
        <div className={`shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-bold ${diff.bg}`}>
          {challenge.difficulty}
        </div>
      </div>

      {challenge.description && (
        <p className="text-sm text-slate-400 leading-relaxed">{challenge.description}</p>
      )}

      {/* Points + Unlock */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
          <Zap className="w-3.5 h-3.5" />
          {diff.pts} pts base
        </div>
        {reqLevel > 1 && (
          <div className={`flex items-center gap-1 ${locked ? 'text-amber-400' : 'text-slate-500'}`}>
            {locked && <Lock className="w-3.5 h-3.5" />}
            {locked ? `Unlocks at Lv.${reqLevel}` : `Lv.${reqLevel}+`}
          </div>
        )}
      </div>

      {/* Instructions preview */}
      {challenge.instructions && (
        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 italic leading-relaxed">
          {challenge.instructions}
        </div>
      )}

      {/* Location note */}
      {challenge.locationNote && (
        <div className="text-xs text-amber-300/90 flex items-start gap-1.5">
          📍 <span>Meet at: <em>{challenge.locationNote}</em></span>
        </div>
      )}

      {/* Action */}
      <button
        onClick={() => onCreateInvite(challenge)}
        disabled={locked || creating || disabled}
        className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${locked || disabled ? 'bg-slate-800/60 text-slate-500 border border-slate-700 cursor-not-allowed' : 'btn-primary'}`}
      >
        {creating ? (
          <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Creating Invite…</>
        ) : locked ? (
          <><Lock className="w-3.5 h-3.5" /> Locked</>
        ) : (
          <><Swords className="w-3.5 h-3.5" /> Create Invite</>
        )}
      </button>
    </div>
  );
}
