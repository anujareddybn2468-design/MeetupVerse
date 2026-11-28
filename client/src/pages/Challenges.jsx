import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { eventAPI, sessionAPI } from '../api/services';
import { MOCK_CHALLENGES } from '../mocks/mockData';
import { Swords, Lock, Zap, Clock, MapPin, Send, Filter, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  "All",
  "Logic & Puzzles",
  "Coding & Tech",
  "Split Trivia",
  "People",
  "Venue Hunt",
  "Creative / Photo"
];

export const Challenges = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { eventCode } = useEvent();

  const [challenges, setChallenges] = useState(MOCK_CHALLENGES);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalChallenge, setModalChallenge] = useState(null);
  const [locationNote, setLocationNote] = useState('');
  const [creating, setCreating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const userLevel = user?.level || 1;

  useEffect(() => {
    if (eventCode) {
      eventAPI.getChallenges(eventCode)
        .then(res => {
          if (res.data?.challenges?.length > 0) {
            setChallenges(res.data.challenges);
          }
        })
        .catch(() => {});
    }
  }, [eventCode]);

  const filtered = challenges.filter(ch => {
    if (selectedCategory === "All") return true;
    return ch.category === selectedCategory;
  });

  const handleOpenInviteModal = (challenge) => {
    setModalChallenge(challenge);
    setLocationNote('');
    setErrorMsg('');
  };

  const handleBroadcastInvite = async (e) => {
    e.preventDefault();
    if (!modalChallenge) return;
    setCreating(true);
    setErrorMsg('');

    try {
      const res = await sessionAPI.createSession({
        challengeId: modalChallenge._id,
        challengeTitle: modalChallenge.title,
        category: modalChallenge.category,
        points: modalChallenge.points,
        locationNote: locationNote.trim() || 'Near the main stage'
      });
      navigate(`/session/${res.data?.sessionId || 'new_session'}`);
    } catch (err) {
      if (err.status === 429) {
        setErrorMsg('Please wait 30s cooldown before creating another challenge invite.');
      } else {
        // Fallback demo redirect
        navigate(`/session/demo_session_lobby`);
      }
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-cyan-950/40 border border-purple-500/30 shadow-glass">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800 text-[11px] font-bold text-cyan-300 uppercase tracking-wider mb-2">
          <Swords className="w-3.5 h-3.5 text-cyan-400" />
          Two-Player Collaborative Catalog
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">Challenge Arena</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
          Select a collaborative puzzle, broadcast a meeting note, and solve together using split clues.
        </p>
      </div>

      {/* Category Pills Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
              selectedCategory === cat
                ? 'bg-purple-600 border-purple-400 text-white shadow-glow'
                : 'bg-slate-900/60 border-slate-700/80 text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Challenge Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((ch) => {
          const isLocked = ch.unlockLevel > userLevel;

          return (
            <div
              key={ch._id}
              className={`rounded-3xl p-5 border flex flex-col justify-between transition relative ${
                isLocked
                  ? 'bg-slate-900/40 border-slate-800 opacity-60'
                  : 'bg-gradient-to-br from-[#111c4a] to-[#0c1437] border-purple-500/25 hover:border-purple-500/50 shadow-glass'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-full border border-cyan-800/60">
                    {ch.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                    <Zap className="w-3.5 h-3.5" />
                    <span>+{ch.points} pts</span>
                  </div>
                </div>

                <h3 className="font-bold text-white text-base mb-1.5">{ch.title}</h3>
                <p className="text-xs text-slate-300 mb-4 line-clamp-2 leading-relaxed">
                  {ch.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                    {ch.timeLimitSec}s limit
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-950/60 text-purple-300 text-[10px] font-medium border border-purple-800/60">
                    {ch.difficulty}
                  </span>
                </div>
              </div>

              {isLocked ? (
                <div className="py-2.5 px-4 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-400 font-semibold text-xs flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4 text-amber-400" />
                  <span>Unlocks at Level {ch.unlockLevel}</span>
                </div>
              ) : (
                <button
                  onClick={() => handleOpenInviteModal(ch)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-glow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Create Open Invite</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Create Open Invite Modal */}
      {modalChallenge && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl bg-[#0f173d] border border-purple-500/40 shadow-glass">
            <h3 className="text-xl font-bold text-white mb-1">Broadcast Challenge Invite</h3>
            <p className="text-xs text-slate-300 mb-4">
              Challenge: <strong>{modalChallenge.title}</strong> (+{modalChallenge.points} pts)
            </p>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs mb-3">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleBroadcastInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Optional Meeting Spot Note (e.g. "Near coffee counter", "Row 4"):
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-cyan-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    maxLength={60}
                    value={locationNote}
                    onChange={(e) => setLocationNote(e.target.value)}
                    placeholder="Where should your partner look for you?"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="text-[11px] text-slate-400">
                * An open invite card will be broadcasted to all active attendees in the venue for 2 minutes.
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalChallenge(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs uppercase tracking-wider shadow-glow"
                >
                  {creating ? 'Broadcasting...' : 'Broadcast Invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
