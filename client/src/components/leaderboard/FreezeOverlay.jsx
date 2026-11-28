import React from 'react';
import { Lock, Sparkles } from 'lucide-react';

export const FreezeOverlay = ({ onAdminReveal, isAdmin }) => {
  return (
    <div className="absolute inset-0 bg-[#080f2b]/90 backdrop-blur-md z-20 flex flex-col items-center justify-center p-6 text-center rounded-3xl border border-amber-500/40">
      <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 mb-4 animate-bounce">
        <Lock className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-black text-white tracking-tight mb-2">
        LEADERBOARD FROZEN
      </h3>
      <p className="text-xs text-slate-300 max-w-sm mb-6 leading-relaxed">
        The leaderboard has entered the final 15-minute stealth countdown. Final points and podium places will be unveiled by the event host on the main projector!
      </p>

      {isAdmin && (
        <button
          onClick={onAdminReveal}
          className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-xs uppercase tracking-wider transition shadow-glow flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-black" />
          Trigger Public Final Reveal
        </button>
      )}
    </div>
  );
};
