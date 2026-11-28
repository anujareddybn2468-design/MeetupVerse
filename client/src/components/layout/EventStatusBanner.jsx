import React from 'react';
import { Lock, XCircle, AlertTriangle } from 'lucide-react';

export const EventStatusBanner = ({ status }) => {
  if (status === 'live') return null;

  const configs = {
    frozen: {
      bg: 'bg-blue-500/15 border-blue-500/30 text-blue-200',
      icon: Lock,
      msg: '🔒 Leaderboard Frozen — Final reveal in progress. No new challenge sessions can be started.',
    },
    closed: {
      bg: 'bg-red-500/15 border-red-500/30 text-red-200',
      icon: XCircle,
      msg: '⛔ This event is now closed. Final rankings have been submitted. Thank you for participating!',
    },
  };

  const cfg = configs[status];
  if (!cfg) return null;
  const Icon = cfg.icon;

  return (
    <div className={`w-full px-4 py-2.5 border-b text-xs font-semibold flex items-center gap-2 justify-center ${cfg.bg}`}>
      <Icon className="w-4 h-4 shrink-0" />
      {cfg.msg}
    </div>
  );
};
