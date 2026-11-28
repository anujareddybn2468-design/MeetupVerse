import React, { useState } from 'react';
import { Swords, UserCheck, Clock, Zap, MapPin } from 'lucide-react';

export const InviteCard = ({ invite, onAccept, onDecline, isOwnInvite }) => {
  const [claiming, setClaiming] = useState(false);

  const handleAccept = async () => {
    setClaiming(true);
    await onAccept(invite._id);
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#121c45] to-[#0c1233] border border-cyan-500/25 p-4 shadow-glass flex flex-col justify-between hover:border-cyan-400/40 transition">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-full border border-cyan-800/60">
            {invite.category || "Split Trivia"}
          </span>
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
            <Zap className="w-3 h-3" />
            +{invite.points || 20} pts
          </span>
        </div>

        <h4 className="font-bold text-white text-sm mb-1">{invite.challengeTitle || "Collaborative Challenge"}</h4>
        
        {/* Inviter Info */}
        <div className="flex items-center gap-2 mt-2 mb-3">
          <div className="w-7 h-7 rounded-full bg-purple-600/40 border border-purple-400 flex items-center justify-center text-xs font-bold text-white">
            {invite.inviterName ? invite.inviterName[0] : 'U'}
          </div>
          <div className="text-xs">
            <span className="text-slate-300 font-medium">{invite.inviterName}</span>
            <span className="text-slate-500 ml-1.5 font-normal">({invite.inviterRole})</span>
          </div>
        </div>

        {invite.locationNote && (
          <div className="flex items-center gap-1.5 text-xs text-amber-300/90 bg-amber-950/30 px-2.5 py-1 rounded-lg border border-amber-500/20 mb-3">
            <MapPin className="w-3 h-3 shrink-0 text-amber-400" />
            <span className="truncate">"{invite.locationNote}"</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 mt-2">
        {isOwnInvite ? (
          <div className="w-full py-2 text-center text-xs text-purple-300 bg-purple-950/40 rounded-xl border border-purple-600/30 animate-pulse">
            Waiting for an attendee to accept...
          </div>
        ) : (
          <>
            <button
              onClick={handleAccept}
              disabled={claiming}
              className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition shadow-cyanGlow disabled:opacity-50"
            >
              <UserCheck className="w-3.5 h-3.5" />
              {claiming ? 'Joining...' : 'Accept Challenge'}
            </button>
            {onDecline && (
              <button
                onClick={() => onDecline(invite._id)}
                className="py-2 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 text-xs font-medium transition border border-slate-700"
              >
                Dismiss
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};
