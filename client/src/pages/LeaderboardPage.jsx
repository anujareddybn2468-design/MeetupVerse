import React, { useEffect, useState, useCallback } from 'react';
import { Trophy, Zap, Award, Wifi, WifiOff, Lock } from 'lucide-react';
import { eventAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { useSocket } from '../hooks/useSocket';
import { MOCK_LEADERBOARD } from '../mocks/mockData';

const MEDAL = { 1: '🥇', 2: '🥈', 3: '🥉' };

function LeaderRow({ entry, rank, isMe, pinned }) {
  const isTop3 = rank <= 3;
  return (
    <div className={`flex items-center gap-3 p-3 sm:p-3.5 rounded-xl transition ${isMe ? 'bg-cyan-500/15 border border-cyan-500/40 shadow-cyanGlow' : isTop3 ? 'bg-gradient-to-r from-purple-600/15 to-cyan-500/10 border border-purple-500/20' : 'bg-slate-900/40 border border-transparent'} ${pinned ? 'border-2 border-purple-500/60' : ''}`}>
      <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold text-sm ${isTop3 ? 'bg-gradient-to-br from-purple-600 to-cyan-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
        {MEDAL[rank] || `#${rank}`}
      </div>
      <div className="relative shrink-0">
        <img src={entry.avatar} alt={entry.fullName} className={`w-10 h-10 rounded-xl object-cover border ${entry.points >= 500 ? 'legend-gold-frame' : 'border-purple-500/30'}`} />
        {entry.points >= 500 && <span className="absolute -top-1 -right-1 text-xs">👑</span>}
      </div>
      <div className="flex-1 min-w-0">
        <div className={`font-semibold text-sm truncate ${isMe ? 'text-cyan-200' : 'text-white'}`}>
          {entry.fullName} {isMe && <span className="text-[10px] text-cyan-400 font-normal">(You)</span>}
        </div>
        <div className="text-[11px] text-slate-400 truncate">{entry.college} · Lv.{entry.level} {entry.levelTitle}</div>
      </div>
      <div className="flex flex-col items-end gap-0.5 shrink-0">
        <div className={`font-bold text-sm ${isMe ? 'text-cyan-300' : 'text-white'}`}>{entry.points} pts</div>
        {entry.badges?.length > 0 && (
          <div className="flex gap-0.5">
            {entry.badges.slice(0, 3).map((_, i) => (
              <span key={i} className="text-[10px]">🏅</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function LeaderboardPage() {
  const { user } = useAuth();
  const { eventCode, eventStatus } = useEvent();
  const { isConnected } = useSocket();

  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBoard = useCallback(async () => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        await new Promise(r => setTimeout(r, 400));
        setEntries(MOCK_LEADERBOARD);
      } else {
        const res = await eventAPI.getLeaderboard(eventCode);
        setEntries(res.data.leaderboard || []);
      }
    } catch {}
    finally { setLoading(false); }
  }, [eventCode]);

  useEffect(() => { fetchBoard(); }, [fetchBoard]);

  // Live refresh every 30s when socket isn't connected
  useEffect(() => {
    if (isConnected) return;
    const t = setInterval(fetchBoard, 30000);
    return () => clearInterval(t);
  }, [isConnected, fetchBoard]);

  const myEntry = entries.find(e => e.userId === user?._id || e.fullName === user?.fullName);
  const myRank  = myEntry ? entries.indexOf(myEntry) + 1 : null;
  const myIsVisible = myRank && myRank <= 50;

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-gold" /> Leaderboard
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">Top 50 participants · Live rankings</p>
        </div>
        <div className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${isConnected ? 'text-green-400 border-green-500/30 bg-green-500/10' : 'text-slate-400 border-slate-700 bg-slate-800/60'}`}>
          {isConnected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          {isConnected ? 'Live' : 'Polling'}
        </div>
      </div>

      {/* Frozen Overlay Banner */}
      {eventStatus === 'frozen' && (
        <div className="p-4 rounded-2xl bg-blue-500/15 border border-blue-500/35 text-blue-200 text-sm flex items-center gap-3">
          <Lock className="w-5 h-5 shrink-0 text-blue-400" />
          <div>
            <div className="font-bold">Leaderboard Frozen</div>
            <div className="text-xs text-blue-300 mt-0.5">Rankings are locked. Final reveal coming soon!</div>
          </div>
        </div>
      )}

      {/* Your Rank Card */}
      {myEntry && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-600/20 to-cyan-500/15 border border-cyan-500/35 shadow-cyanGlow">
          <div className="text-xs font-semibold text-cyan-400 mb-2 uppercase tracking-widest">Your Position</div>
          <LeaderRow entry={myEntry} rank={myRank} isMe />
        </div>
      )}

      {/* Top 50 */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="glass-card p-4 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-3">
            <Zap className="w-3.5 h-3.5 text-purple-400" /> Rankings
          </div>
          {entries.map((entry, i) => (
            <LeaderRow
              key={entry.userId || i}
              entry={entry}
              rank={i + 1}
              isMe={entry.userId === user?._id || entry.fullName === user?.fullName}
            />
          ))}
          {entries.length === 0 && (
            <div className="text-center py-10 text-slate-400 text-sm">No participants yet.</div>
          )}
        </div>
      )}

      {/* Pinned my rank on mobile if not in top 50 */}
      {myEntry && !myIsVisible && (
        <div className="sm:hidden fixed bottom-20 left-0 right-0 px-4 z-30">
          <div className="glass-card p-3 border-purple-500/50">
            <div className="text-[10px] text-purple-400 font-bold mb-1.5 uppercase tracking-widest">Your Position</div>
            <LeaderRow entry={myEntry} rank={myRank} isMe pinned />
          </div>
        </div>
      )}
    </div>
  );
}
