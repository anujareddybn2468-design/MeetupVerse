import React from 'react';
import { Clock, XCircle, Loader2 } from 'lucide-react';
import { useCountdown } from '../../hooks/useCountdown';

export const WaitingLobby = ({ session, onCancel }) => {
  const { formatted, isExpired } = useCountdown(120, onCancel);

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-b from-[#111c4a] to-[#0c1238] border border-purple-500/30 text-center shadow-glass">
      <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-purple-500/20 border-t-cyan-400 animate-spin"></div>
        <Clock className="w-8 h-8 text-cyan-300" />
      </div>

      <h2 className="text-xl font-bold text-white mb-1">Waiting for Partner</h2>
      <p className="text-xs text-slate-300 mb-4">
        Challenge invite broadcasted to the venue. Awaiting another attendee to accept.
      </p>

      {/* Countdown Timer */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-cyan-300 font-mono text-lg font-bold mb-6">
        <span>Invite Expires In:</span>
        <span className="text-white">{formatted}</span>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-left text-xs mb-6 space-y-1.5">
        <div className="text-slate-400">Selected Challenge:</div>
        <div className="font-semibold text-white">{session?.challengeTitle || "Collaborative Challenge"}</div>
        {session?.locationNote && (
          <div className="text-amber-300 italic pt-1">
            Meeting spot: "{session.locationNote}"
          </div>
        )}
      </div>

      <button
        onClick={onCancel}
        className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-red-500/20 hover:text-red-300 text-slate-400 border border-slate-700 hover:border-red-500/40 font-semibold text-xs transition flex items-center justify-center gap-2"
      >
        <XCircle className="w-4 h-4" />
        Cancel Invitation
      </button>
    </div>
  );
};
