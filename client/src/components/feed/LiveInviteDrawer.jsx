import React from 'react';
import { Radio, ChevronRight, X } from 'lucide-react';
import { InviteCard } from './InviteCard';

export const LiveInviteDrawer = ({ invites = [], onAccept, onDecline, currentUserId }) => {
  if (invites.length === 0) return null;

  return (
    <div className="mb-6 p-4 rounded-2xl bg-[#0e163b]/90 border border-cyan-500/30 shadow-glass">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <h3 className="font-bold text-sm text-white tracking-wide uppercase">
            Live Open Invites ({invites.length})
          </h3>
        </div>
        <span className="text-[11px] text-cyan-300 font-medium">Real-time room</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {invites.map((inv) => (
          <InviteCard
            key={inv._id}
            invite={inv}
            onAccept={onAccept}
            onDecline={onDecline}
            isOwnInvite={inv.inviterId === currentUserId}
          />
        ))}
      </div>
    </div>
  );
};
