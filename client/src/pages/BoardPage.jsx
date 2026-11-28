import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Trophy, Zap, Lock, Eye } from 'lucide-react';
import { eventAPI } from '../api/services';
import { useSocket } from '../hooks/useSocket';
import { MOCK_LEADERBOARD, MOCK_EVENT } from '../mocks/mockData';

const MEDAL_COLORS = {
  1: 'from-yellow-400 to-amber-500 text-yellow-900',
  2: 'from-slate-300 to-slate-400 text-slate-900',
  3: 'from-amber-700 to-amber-600 text-amber-100',
};

export default function BoardPage() {
  const { code } = useParams();
  const { isConnected } = useSocket();
  const [event, setEvent] = useState(null);
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState('live');
  const [revealed, setRevealed] = useState(false);
  const [now, setNow] = useState(new Date());

  // Clock
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const fetchData = useCallback(async () => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        setEvent(MOCK_EVENT);
        setEntries(MOCK_LEADERBOARD.slice(0, 10));
        return;
      }
      const [evRes, lbRes] = await Promise.all([
        eventAPI.getEventByCode(code),
        eventAPI.getLeaderboard(code),
      ]);
      setEvent(evRes.data.event);
      setStatus(evRes.data.event.status);
      setEntries((lbRes.data.leaderboard || []).slice(0, 10));
    } catch {}
  }, [code]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Poll every 15s
  useEffect(() => {
    const t = setInterval(fetchData, 15000);
    return () => clearInterval(t);
  }, [fetchData]);

  const joinUrl = `${window.location.origin}/join/${code}`;

  return (
    <div className="min-h-screen bg-background text-white overflow-hidden relative">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-glow">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xs text-purple-300 font-semibold uppercase tracking-widest">MeetupVerse</div>
              <div className="text-xl font-extrabold leading-tight">{event?.name || code}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black font-mono text-cyan-300">
              {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <div className="text-xs text-slate-400">
              {isConnected ? <span className="text-green-400">● Live</span> : '○ Polling'}
            </div>
          </div>
        </div>

        {/* Frozen Banner */}
        {status === 'frozen' && !revealed && (
          <div className="mb-6 p-4 rounded-2xl bg-blue-500/20 border border-blue-500/40 text-blue-200 flex items-center gap-3 text-lg font-bold">
            <Lock className="w-6 h-6 shrink-0 text-blue-400" />
            🔒 Leaderboard Frozen — Final Reveal Pending
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leaderboard */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-6 h-6 text-gold" />
              <h2 className="text-2xl font-extrabold gradient-text">Top 10 Participants</h2>
            </div>

            {entries.map((entry, i) => {
              const rank = i + 1;
              const isFrozen = status === 'frozen' && !revealed;
              const gradient = MEDAL_COLORS[rank] || null;
              return (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition ${gradient ? `bg-gradient-to-r ${gradient} bg-opacity-20` : 'bg-slate-900/60 border-slate-800'} ${isFrozen && rank > 3 ? 'opacity-30 blur-sm' : ''}`}
                >
                  <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-xl font-black ${gradient ? `bg-gradient-to-br ${gradient}` : 'bg-slate-800 text-slate-400 text-base'}`}>
                    {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `${rank}`}
                  </div>
                  <img src={entry.avatar} alt="" className={`w-14 h-14 rounded-2xl object-cover border-2 ${entry.points >= 500 ? 'legend-gold-frame' : 'border-purple-500/40'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xl font-extrabold truncate">{isFrozen && rank > 3 ? '??????' : entry.fullName}</div>
                    <div className="text-sm text-slate-400 truncate">{entry.college} · Lv.{entry.level} {entry.levelTitle}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-cyan-300">{isFrozen && rank > 3 ? '???' : entry.points}</div>
                    <div className="text-xs text-slate-400">points</div>
                  </div>
                </div>
              );
            })}

            {/* Reveal button for admin */}
            {status === 'frozen' && !revealed && (
              <button
                onClick={() => setRevealed(true)}
                className="w-full mt-4 py-4 rounded-2xl bg-gradient-to-r from-gold to-amber-400 text-black font-extrabold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition shadow-[0_0_30px_rgba(251,191,36,0.4)]"
              >
                <Eye className="w-6 h-6" /> Reveal Final Rankings!
              </button>
            )}
          </div>

          {/* QR + Info Sidebar */}
          <div className="space-y-5">
            <div className="glass-card p-6 text-center">
              <div className="text-xs font-bold text-purple-300 uppercase tracking-widest mb-3">Join This Event</div>
              <div className="p-3 bg-white rounded-2xl inline-block mb-3">
                <QRCodeSVG value={joinUrl} size={150} level="M" />
              </div>
              <div className="font-mono text-lg font-extrabold text-cyan-300 mb-1">{code}</div>
              <div className="text-xs text-slate-400">Scan or visit meetupverse.app/join/{code}</div>
            </div>

            <div className="glass-card p-5 text-center">
              <div className="text-4xl font-black gradient-text">{entries.length ? entries[0]?.points : 0}</div>
              <div className="text-xs text-slate-400 mt-1">Top Score</div>
              <div className="text-sm font-semibold text-white mt-2">{entries[0]?.fullName || '—'}</div>
            </div>

            <div className="glass-card p-5 text-center">
              <div className="text-4xl font-black text-purple-300">{event?.participantsCount || entries.length}</div>
              <div className="text-xs text-slate-400 mt-1">Participants</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
