import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap, Users, Trophy, Sparkles, QrCode, ArrowRight,
  Brain, Terminal, MapPin, Camera, ChevronDown, Star,
  Shield, Globe, Award
} from 'lucide-react';

const FEATURES = [
  { icon: QrCode, title: 'QR Event Joining', desc: 'Scan a code to instantly join any live event and dive into the game.' },
  { icon: Sparkles, title: 'AI-Powered Matching', desc: 'Gemini AI analyzes your skills and recommends your ideal networking partners.' },
  { icon: Zap, title: 'Split-Clue Challenges', desc: 'Each player gets half a clue. Collaborate physically to solve it together.' },
  { icon: Trophy, title: 'Live Leaderboard', desc: 'Real-time rankings projected on the venue screen. Race to the top.' },
  { icon: Award, title: 'Unlockable Badges', desc: '8 achievement badges rewarding exploration, skill, and social connections.' },
  { icon: Shield, title: 'Anti-Gaming Security', desc: 'Server-authoritative scoring prevents cheating. Every point is real.' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Scan & Join', desc: 'Point your camera at the event QR code. Instantly join the live session and create your tech profile.' },
  { step: '02', title: 'Discover People', desc: 'AI recommends your top 5 networking matches based on complementary skills and goals.' },
  { step: '03', title: 'Accept a Challenge', desc: 'Browse 6 categories of two-player challenges. Create or accept an invite from the live feed.' },
  { step: '04', title: 'Find Your Partner', desc: 'Use the appearance hint to locate your partner at the venue. Exchange 4-digit verification codes.' },
  { step: '05', title: 'Solve Together', desc: 'You have clue A, they have clue B. Communicate and collaborate to find the shared answer.' },
  { step: '06', title: 'Earn & Rise', desc: 'Server calculates your points + bonuses. Unlock badges, level up, and climb the leaderboard.' },
];

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Elena Rostova', role: 'AI/ML Engineer', pts: 340, badge: '🏆' },
  { rank: 2, name: 'Marcus Vance',  role: 'Backend Dev',    pts: 295, badge: '🥈' },
  { rank: 3, name: 'Aisha Patel',   role: 'UI/UX Designer', pts: 260, badge: '🥉' },
  { rank: 4, name: 'Devon Zhang',   role: 'DevOps',          pts: 215, badge: null },
  { rank: 5, name: 'Jamie Parker',  role: 'Frontend Dev',    pts: 175, badge: null },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [eventCode, setEventCode] = useState('');

  const handleJoin = (e) => {
    e.preventDefault();
    if (eventCode.trim()) navigate(`/join/${eventCode.trim().toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-purple-500/15 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold gradient-text">MeetupVerse</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-slate-300 hover:text-white transition font-medium">Log In</Link>
            <Link to="/signup" className="btn-primary text-xs py-2">Sign Up Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-4 text-center overflow-hidden">
        {/* Background Orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-600/20 border border-purple-500/40 text-xs text-purple-300 font-semibold mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
            Scan. Connect. Play. Discover.
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 animate-slide-up">
            Networking,{' '}
            <span className="gradient-text">But Make It</span>
            <br />a Game.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            MeetupVerse transforms tech meetups into multiplayer networking adventures.
            Discover complementary minds, solve split-clue puzzles together, earn badges, and
            compete on a live leaderboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link to="/signup" className="btn-primary text-base px-8 py-3.5 flex items-center gap-2 group">
              Start Networking
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <form onSubmit={handleJoin} className="flex gap-2">
              <input
                value={eventCode}
                onChange={e => setEventCode(e.target.value)}
                placeholder="Event code (e.g. TC2026)"
                className="input-field w-44 text-sm"
              />
              <button type="submit" className="btn-cyan text-sm py-2.5 px-4 flex items-center gap-1.5">
                <QrCode className="w-4 h-4" />
                Join
              </button>
            </form>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 text-center">
            {[['6', 'Challenge Categories'], ['8', 'Unlockable Badges'], ['5', 'Skill Levels'], ['∞', 'Connections']].map(([n, l]) => (
              <div key={l}>
                <div className="text-2xl font-black gradient-text">{n}</div>
                <div className="text-xs text-slate-400 mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-panel/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title mb-3">Everything You Need to <span className="gradient-text">Network Like a Pro</span></h2>
            <p className="text-slate-400 max-w-xl mx-auto">Built for developer meetups, hackathons, college festivals, and tech conferences.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card p-6 hover:border-purple-500/40 transition group">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-600/30 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center mb-4 group-hover:border-purple-500/60 transition">
                  <Icon className="w-5 h-5 text-cyan-300" />
                </div>
                <h3 className="font-bold text-white mb-1.5">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title mb-3">How It <span className="gradient-text">Works</span></h2>
            <p className="text-slate-400">From QR scan to Champion — your journey in 6 steps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div key={step} className="relative p-6 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#111c4a]/60 to-[#0d1437]/60 hover:border-purple-500/40 transition">
                <div className="text-5xl font-black text-purple-500/20 absolute top-4 right-5 leading-none select-none">{step}</div>
                <div className="relative">
                  <div className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">Step {step}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="py-20 px-4 bg-panel/40">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title mb-3"><span className="gradient-text">Live</span> Leaderboard</h2>
            <p className="text-slate-400">Watch the rankings update in real-time on the venue projector.</p>
          </div>
          <div className="glass-card p-6 space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-cyan-400 font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-ping" /> Live — TechConnect 2026
              </span>
              <Trophy className="w-5 h-5 text-gold" />
            </div>
            {MOCK_LEADERBOARD.map(({ rank, name, role, pts, badge }) => (
              <div key={rank} className={`flex items-center gap-4 p-3 rounded-xl transition ${rank <= 3 ? 'bg-gradient-to-r from-purple-600/15 to-cyan-500/10 border border-purple-500/25' : 'bg-slate-900/40'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${rank === 1 ? 'bg-gold/20 text-gold border border-gold/40' : rank === 2 ? 'bg-slate-400/20 text-slate-300 border border-slate-500/40' : rank === 3 ? 'bg-amber-700/20 text-amber-400 border border-amber-700/40' : 'bg-slate-800 text-slate-400'}`}>
                  {badge || `#${rank}`}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-white text-sm truncate">{name}</div>
                  <div className="text-xs text-slate-400 truncate">{role}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-cyan-300 text-sm">{pts} pts</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="section-title mb-4">Ready to <span className="gradient-text">Play?</span></h2>
          <p className="text-slate-400 mb-8">Join thousands of developers turning awkward networking into an exciting multiplayer adventure.</p>
          <Link to="/signup" className="btn-primary text-base px-10 py-4 inline-flex items-center gap-2 group">
            Create Your Profile
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/15 py-8 px-4 text-center text-xs text-slate-500">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
            <Zap className="w-3 h-3 text-white" />
          </div>
          <span className="font-bold text-slate-300">MeetupVerse</span>
        </div>
        <p>© 2026 MeetupVerse. Making every tech meetup an interactive adventure.</p>
      </footer>
    </div>
  );
}
