import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { eventAPI } from '../api/services';
import { MOCK_LEADERBOARD } from '../mocks/mockData';
import { Sparkles, Trophy, Lock, Radio } from 'lucide-react';

export const ProjectorBoard = () => {
  const { code = "TC2026" } = useParams();
  const [top10, setTop10] = useState(MOCK_LEADERBOARD.slice(0, 10));
  const [status, setStatus] = useState("live");
  const [revealTriggered, setRevealTriggered] = useState(false);

  const joinUrl = `${window.location.origin}/join/${code.toUpperCase()}`;

  useEffect(() => {
    // Poll top 10 every 5 seconds for stage display
    const interval = setInterval(() => {
      eventAPI.getLeaderboard(code)
        .then(res => {
          if (res.data?.leaderboard) {
            setTop10(res.data.leaderboard.slice(0, 10));
          }
          if (res.data?.status) {
            setStatus(res.data.status);
          }
        })
        .catch(() => {});
    }, 5000);

    return () => clearInterval(interval);
  }, [code]);

  const isFrozen = status === 'frozen' && !revealTriggered;

  return (
    <div className="min-h-screen bg-[#05091e] text-white p-8 sm:p-12 flex flex-col justify-between font-sans">
      {/* Top Projector Header */}
      <div className="flex items-center justify-between border-b border-purple-500/30 pb-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-glow">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
                Meetup<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Verse</span>
              </h1>
              <span className="px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/40 text-xs font-mono text-cyan-300">
                EVENT: {code.toUpperCase()}
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-1">Live Venue Multiplayer Networking Leaderboard</p>
          </div>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-3">
          <div className={`px-4 py-2 rounded-2xl border text-sm font-bold flex items-center gap-2 ${
            status === 'frozen'
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
              : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
          }`}>
            <span className={`w-3 h-3 rounded-full ${status === 'frozen' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400 animate-ping'}`} />
            <span>{status === 'frozen' ? 'LEADERBOARD FROZEN' : 'LIVE SCORING ACTIVE'}</span>
          </div>
        </div>
      </div>

      {/* Main Split Layout: Top 10 + QR Scanner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
        {/* Top 10 Leaderboard Rankings (8 cols) */}
        <div className="lg:col-span-8 rounded-3xl bg-[#0b1233]/80 border border-purple-500/30 p-6 sm:p-8 shadow-glass relative min-h-[500px]">
          {isFrozen && (
            <div className="absolute inset-0 bg-[#05091e]/90 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center p-8 text-center z-20">
              <Lock className="w-16 h-16 text-amber-400 animate-bounce mb-4" />
              <h2 className="text-4xl font-black text-white mb-2">FINAL 15 MINUTES FROZEN</h2>
              <p className="text-base text-slate-300 max-w-md">
                Scores and final podium winners are locked for the Grand Finale Announcement!
              </p>
            </div>
          )}

          <div className="space-y-3">
            {top10.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition ${
                  entry.rank === 1
                    ? 'bg-gradient-to-r from-amber-500/25 to-transparent border-amber-400 shadow-glow'
                    : entry.rank === 2
                    ? 'bg-gradient-to-r from-slate-400/20 to-transparent border-slate-300'
                    : entry.rank === 3
                    ? 'bg-gradient-to-r from-amber-700/20 to-transparent border-amber-600'
                    : 'bg-[#121c45]/40 border-purple-500/20'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-base ${
                    entry.rank === 1
                      ? 'bg-amber-400 text-black shadow-glow'
                      : entry.rank === 2
                      ? 'bg-slate-300 text-black'
                      : entry.rank === 3
                      ? 'bg-amber-700 text-white'
                      : 'bg-slate-800 text-slate-300'
                  }`}>
                    {entry.rank}
                  </div>

                  <div className={`w-12 h-12 rounded-2xl overflow-hidden border ${entry.points >= 500 ? 'legend-gold-frame' : 'border-purple-400/40'}`}>
                    <img src={entry.user.avatar} alt={entry.user.fullName} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <div className="font-extrabold text-white text-base sm:text-lg">
                      {entry.user.fullName}
                    </div>
                    <div className="text-xs text-purple-300">
                      {entry.user.role} • <span className="text-slate-400">{entry.user.college}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono text-xl sm:text-2xl font-black text-cyan-300">
                    {entry.points} <span className="text-xs font-normal text-slate-400">pts</span>
                  </div>
                  <div className="text-xs font-bold text-purple-400">
                    Lvl {entry.level} · {entry.levelTitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QR Code & Venue Joining Info (4 cols) */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111c4a] to-[#0c1238] border border-cyan-500/40 shadow-glass flex flex-col items-center text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-300 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-800 mb-4">
            Scan to Play & Connect
          </span>

          {/* High Contrast Venue QR Code */}
          <div className="p-4 rounded-3xl bg-white shadow-2xl mb-4">
            <QRCodeSVG
              value={joinUrl}
              size={220}
              level="H"
              includeMargin={true}
            />
          </div>

          <h3 className="text-xl font-bold text-white mb-1">Open Your Phone Camera</h3>
          <p className="text-xs text-slate-300 max-w-xs mb-4 leading-relaxed">
            Scan QR code to join event <strong>{code.toUpperCase()}</strong> directly. Solve 2-player challenges and climb this board!
          </p>

          <div className="w-full p-3 rounded-2xl bg-black/40 border border-purple-500/30 text-xs font-mono text-cyan-300 break-all">
            {joinUrl}
          </div>
        </div>
      </div>

      {/* Projector Footer */}
      <div className="mt-8 pt-6 border-t border-purple-500/20 flex justify-between items-center text-xs text-slate-500">
        <span>MEETUPVERSE · High-Contrast Venue Projector Feed</span>
        <span>Auto-refreshes every 5 seconds</span>
      </div>
    </div>
  );
};
