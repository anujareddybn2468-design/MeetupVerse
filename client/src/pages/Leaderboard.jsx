import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { useSocket } from '../hooks/useSocket';
import { usePollingFallback } from '../hooks/usePollingFallback';
import { eventAPI } from '../api/services';
import { MOCK_LEADERBOARD } from '../mocks/mockData';
import { RankRow } from '../components/leaderboard/RankRow';
import { PinnedSelfRank } from '../components/leaderboard/PinnedSelfRank';
import { FreezeOverlay } from '../components/leaderboard/FreezeOverlay';
import { Trophy, Radio, RefreshCw, Sparkles, Lock } from 'lucide-react';

export const Leaderboard = () => {
  const { user } = useAuth();
  const { eventCode, eventStatus, setEventStatus } = useEvent();
  const { isConnected } = useSocket();

  const [leaderboard, setLeaderboard] = useState(MOCK_LEADERBOARD);
  const [loading, setLoading] = useState(false);
  const [unmasked, setUnmasked] = useState(false);

  const fetchLeaderboard = async () => {
    if (!eventCode) return;
    try {
      const res = await eventAPI.getLeaderboard(eventCode);
      if (res.data?.leaderboard) {
        setLeaderboard(res.data.leaderboard);
      }
    } catch (err) {
      // Keep existing
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [eventCode]);

  // Weak venue Wi-Fi fallback: polls every 10s if disconnected
  usePollingFallback(isConnected, fetchLeaderboard, 10000);

  const selfEntry = leaderboard.find(
    (e) => e.user?._id === user?._id || e.user?.fullName?.includes('(You)')
  ) || {
    rank: 4,
    user: user || { fullName: 'You', role: 'Frontend', avatar: '' },
    points: user?.points || 175,
    level: user?.level || 3,
    levelTitle: 'Builder'
  };

  const isFrozen = eventStatus === 'frozen' && !unmasked;

  return (
    <div className="max-w-4xl mx-auto space-y-6 relative pb-20 sm:pb-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-cyan-950/40 border border-purple-500/30 shadow-glass flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800 text-[11px] font-bold text-cyan-300 uppercase tracking-wider mb-2">
            <Trophy className="w-3.5 h-3.5 text-cyan-400" />
            Live Top 50 Rankings
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Event Leaderboard</h1>
          <p className="text-xs text-slate-300 mt-1">
            Real-time standings updated via WebSocket with 10s resilience polling fallback.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 border border-slate-700 text-xs">
            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span className="text-slate-300 text-[11px]">{isConnected ? 'Live Socket' : 'Polling (10s)'}</span>
          </div>

          <button
            onClick={fetchLeaderboard}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Leaderboard Table Container */}
      <div className="relative rounded-3xl bg-[#0e163b]/60 border border-purple-500/20 p-4 sm:p-6 shadow-glass">
        {isFrozen && (
          <FreezeOverlay
            isAdmin={user?.isAdmin}
            onAdminReveal={() => setUnmasked(true)}
          />
        )}

        <div className="space-y-3">
          {leaderboard.map((entry) => {
            const isSelf = entry.user?._id === user?._id || entry.user?.fullName?.includes('(You)');
            return (
              <RankRow
                key={entry.rank}
                entry={entry}
                isCurrentUser={isSelf}
              />
            );
          })}
        </div>
      </div>

      {/* Pinned Mobile Self Standing */}
      <PinnedSelfRank selfEntry={selfEntry} />
    </div>
  );
};
