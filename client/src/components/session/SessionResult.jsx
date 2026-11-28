import React, { useEffect } from 'react';
import { Trophy, Award, Zap, ArrowRight, XCircle, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

export const SessionResult = ({ result, onReturnToLobby }) => {
  const isSuccess = result?.status === 'Completed' || result?.state === 'Completed';
  const isPending = result?.status === 'PendingReview' || result?.state === 'PendingReview';
  const isFailure = !isSuccess && !isPending;

  useEffect(() => {
    if (isSuccess) {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  }, [isSuccess]);

  if (isPending) {
    return (
      <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-b from-[#111c4a] to-[#0c1238] border border-cyan-500/30 text-center shadow-glass">
        <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400/40 mx-auto mb-4 flex items-center justify-center text-cyan-300">
          <Clock className="w-8 h-8 animate-pulse" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Submission In Review</h2>
        <p className="text-xs text-slate-300 mb-6 leading-relaxed">
          Your elevator pitch and proof have been queued for the Event Administrator in <strong>/admin/proofs</strong>. Points and badges will award automatically upon approval!
        </p>
        <button
          onClick={onReturnToLobby}
          className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs transition"
        >
          Return to Networking
        </button>
      </div>
    );
  }

  if (isFailure) {
    return (
      <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-b from-[#111c4a] to-[#0c1238] border border-red-500/30 text-center shadow-glass">
        <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/40 mx-auto mb-4 flex items-center justify-center text-red-400">
          <XCircle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Challenge Incomplete</h2>
        <p className="text-xs text-slate-300 mb-2">
          {result?.reason || "Time expired, max attempts reached, or challenge was abandoned."}
        </p>
        <div className="text-xs text-purple-300 bg-purple-950/40 p-3 rounded-xl border border-purple-500/20 mb-6">
          0 points earned. This challenge has been returned to both players' unlocked challenge catalogs!
        </div>
        <button
          onClick={onReturnToLobby}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition border border-slate-700"
        >
          Return to Lobby
        </button>
      </div>
    );
  }

  // Completed / Success State
  const breakdown = result?.scoreBreakdown || {
    basePoints: 20,
    speedBonus: 5,
    newPartnerBonus: 5,
    crossRoleBonus: 5,
    hintPenalty: 0,
    total: 35
  };

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-b from-[#111c4a] to-[#0c1238] border border-purple-500/30 text-center shadow-glass">
      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-400 mx-auto mb-4 flex items-center justify-center text-white shadow-glow">
        <Trophy className="w-8 h-8" />
      </div>

      <h2 className="text-2xl font-black text-white tracking-tight mb-1">Challenge Solved!</h2>
      <p className="text-xs text-slate-300 mb-5">
        Outstanding teamwork! Points have been verified and recorded to your ledger.
      </p>

      {/* Itemized Score Breakdown */}
      <div className="p-4 rounded-2xl bg-black/40 border border-purple-500/30 text-left text-xs space-y-2 mb-5">
        <div className="flex justify-between items-center text-slate-300 pb-1.5 border-b border-white/10 font-medium">
          <span>Score Breakdown</span>
          <span className="text-purple-400">Points</span>
        </div>

        <div className="flex justify-between text-slate-300">
          <span>Base Points</span>
          <span className="font-mono font-bold">+{breakdown.basePoints}</span>
        </div>

        {breakdown.speedBonus > 0 && (
          <div className="flex justify-between text-cyan-300">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-cyan-400" />
              Speed Bonus (&lt;50% time)
            </span>
            <span className="font-mono font-bold">+{breakdown.speedBonus}</span>
          </div>
        )}

        {breakdown.newPartnerBonus > 0 && (
          <div className="flex justify-between text-emerald-300">
            <span>First time with partner</span>
            <span className="font-mono font-bold">+{breakdown.newPartnerBonus}</span>
          </div>
        )}

        {breakdown.crossRoleBonus > 0 && (
          <div className="flex justify-between text-purple-300">
            <span>Cross-Role bonus</span>
            <span className="font-mono font-bold">+{breakdown.crossRoleBonus}</span>
          </div>
        )}

        {breakdown.hintPenalty > 0 && (
          <div className="flex justify-between text-red-300">
            <span>Hint penalty</span>
            <span className="font-mono font-bold">-{breakdown.hintPenalty}</span>
          </div>
        )}

        <div className="flex justify-between items-center pt-2 border-t border-white/10 text-white font-bold text-sm">
          <span>Total Points Awarded:</span>
          <span className="font-mono text-cyan-300 text-lg">+{breakdown.total}</span>
        </div>
      </div>

      {/* Badges Unlocked */}
      {result?.badgesUnlocked && result.badgesUnlocked.length > 0 && (
        <div className="mb-5 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-left">
          <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1 mb-2">
            <Award className="w-3.5 h-3.5" />
            Badge Unlocked!
          </div>
          {result.badgesUnlocked.map((b, idx) => (
            <div key={idx} className="text-xs font-semibold text-white">
              ⭐ {b.name} — {b.desc}
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onReturnToLobby}
        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-glow"
      >
        <span>Return to Networking Lobby</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
