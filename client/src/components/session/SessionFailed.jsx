import React from 'react';
import { XCircle, AlertTriangle, ArrowLeft } from 'lucide-react';

const FAIL_MESSAGES = {
  Expired:   { title: 'Time Expired', desc: 'The challenge timer ran out before a solution was found.', icon: '⏱️' },
  Abandoned: { title: 'Challenge Abandoned', desc: 'You quit the challenge. The session has been released back to the pool.', icon: '🚪' },
  Failed:    { title: 'Challenge Failed', desc: 'The maximum incorrect attempts were exceeded.', icon: '❌' },
};

export const SessionFailed = ({ session, onReturn }) => {
  const state = session?.state || 'Failed';
  const cfg = FAIL_MESSAGES[state] || FAIL_MESSAGES.Failed;
  const reason = session?.failReason;

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-b from-[#1f0a0a] to-[#0a0608] border border-red-500/30 shadow-glass text-center space-y-5">
      <div className="text-6xl">{cfg.icon}</div>
      <div>
        <h2 className="text-xl font-extrabold text-red-300">{cfg.title}</h2>
        <p className="text-sm text-slate-400 mt-2">{reason || cfg.desc}</p>
      </div>
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700">
        <div className="text-sm font-bold text-slate-400">Points Earned</div>
        <div className="text-3xl font-black text-red-400 mt-1">0 pts</div>
        <div className="text-xs text-slate-500 mt-1">No points awarded for this session</div>
      </div>
      <button onClick={onReturn} className="btn-secondary w-full py-3 flex items-center justify-center gap-2">
        <ArrowLeft className="w-4 h-4" /> Back to Challenges
      </button>
    </div>
  );
};
