import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, QrCode, Swords, Users, Trophy, ArrowRight, ShieldCheck } from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto py-6 sm:py-12 px-2 sm:px-4">
      {/* Hero Section */}
      <div className="text-center mb-16 relative">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-cyan-300 text-xs font-semibold mb-6 shadow-cyanGlow">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Transforming Tech Meetups Into Live Multiplayer Games</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
          Networking, But Make It <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
            A Live Game.
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Forget awkward small talk and stiff business cards. Scan an event QR, discover complementary tech minds, verify in-person handshakes, and solve collaborative split-clue challenges.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate('/join/TC2026')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-sm shadow-glow transition flex items-center justify-center gap-2"
          >
            <QrCode className="w-4 h-4" />
            <span>Join Event (TC2026)</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>

          <button
            onClick={() => navigate('/signup')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-purple-500/30 font-semibold text-sm transition"
          >
            Create Tech Profile
          </button>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#111c4a] to-[#0d1437] border border-purple-500/20 shadow-glass">
          <div className="w-12 h-12 rounded-2xl bg-purple-600/30 border border-purple-400/30 flex items-center justify-center text-purple-300 mb-4">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-lg mb-2">AI Complementary Discovery</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Our backend AI analyzes roles, skills, and projects to match frontend builders with AI researchers, full-stack devs with designers, and founders with engineers.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#111c4a] to-[#0d1437] border border-cyan-500/20 shadow-glass">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/30 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-lg mb-2">4-Digit Physical Handshake</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            No remote bot spam. Attendees must spot their partner physically in the venue using appearance hints and enter matching 4-digit pairing codes to unlock puzzles.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#111c4a] to-[#0d1437] border border-amber-500/20 shadow-glass">
          <div className="w-12 h-12 rounded-2xl bg-amber-600/30 border border-amber-400/30 flex items-center justify-center text-amber-300 mb-4">
            <Swords className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-lg mb-2">Split-Clue Two-Player Arena</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Player A receives Clue A. Player B receives Clue B. Neither can solve the puzzle alone. Communicate verbally, synthesize logic, and submit normalized solutions.
          </p>
        </div>
      </div>

      {/* Gamification Preview Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-cyan-950/40 border border-purple-500/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-glow">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800">
            Gamification Engine
          </span>
          <h2 className="text-2xl font-black text-white mt-2 mb-1">
            Earn Points, Unlock 8 Badges, & Reach Legend Level 5
          </h2>
          <p className="text-xs text-slate-300 max-w-xl">
            Compete on the live venue projector. Unlock Speed Bonuses, Cross-Role multipliers, and claim the golden Legend frame.
          </p>
        </div>

        <button
          onClick={() => navigate('/leaderboard')}
          className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider shrink-0 transition"
        >
          View Live Leaderboard
        </button>
      </div>
    </div>
  );
};
