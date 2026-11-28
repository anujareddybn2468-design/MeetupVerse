import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Swords, Search, AlertCircle, Loader2, Filter } from 'lucide-react';
import { eventAPI, sessionAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { useSocket } from '../hooks/useSocket';
import { MOCK_CHALLENGES } from '../mocks/mockData';
import { ChallengeCard } from '../components/challenge/ChallengeCard';

const CATEGORIES = ['All', 'Logic & Puzzles', 'Coding & Tech', 'Split Trivia', 'People', 'Venue Hunt', 'Creative / Photo'];
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

export default function ChallengesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { eventCode, eventStatus } = useEvent();
  const { addToast } = useSocket();

  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [diffFilter, setDiffFilter] = useState('All');
  const [search, setSearch] = useState('');

  const targetUserId = location.state?.targetUserId;
  const targetName   = location.state?.targetName;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (import.meta.env.VITE_USE_MOCKS === 'true') {
          await new Promise(r => setTimeout(r, 500));
          setChallenges(MOCK_CHALLENGES);
        } else {
          const res = await eventAPI.getChallenges(eventCode);
          setChallenges(res.data.challenges || []);
        }
      } catch (err) {
        setError(err.message || 'Failed to load challenges.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [eventCode]);

  const handleCreate = async (challenge) => {
    if (eventStatus === 'closed') {
      addToast({ type: 'error', title: 'Event Closed', message: 'No new challenges can be created.' });
      return;
    }
    setCreating(challenge._id);
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        await new Promise(r => setTimeout(r, 600));
        navigate('/session/mock_session_1');
        return;
      }
      const payload = { challengeId: challenge._id, eventCode };
      if (targetUserId) payload.targetUserId = targetUserId;
      const res = await sessionAPI.createSession(payload);
      navigate(`/session/${res.data.session._id}`);
    } catch (err) {
      addToast({ type: 'error', title: 'Could Not Create Invite', message: err.message });
    } finally {
      setCreating(null);
    }
  };

  const userLevel = user?.level || 1;

  const filtered = challenges.filter(c => {
    const catMatch  = categoryFilter === 'All' || c.category === categoryFilter;
    const diffMatch = diffFilter === 'All' || c.difficulty === diffFilter;
    const textMatch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.description?.toLowerCase().includes(search.toLowerCase());
    return catMatch && diffMatch && textMatch;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Swords className="w-5 h-5 text-purple-400" />
          <h1 className="text-2xl font-extrabold text-white">Challenge Catalog</h1>
        </div>
        <p className="text-sm text-slate-400">
          Two-player split-clue challenges. {targetName && <span className="text-cyan-300 font-medium">Directed invite to: {targetName}</span>}
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search challenges…"
            className="input-field pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border whitespace-nowrap transition ${categoryFilter === cat ? 'bg-purple-600/40 border-purple-400 text-white' : 'border-slate-700 text-slate-400 hover:border-purple-500'}`}
            >{cat}</button>
          ))}
        </div>
        <div className="flex gap-2">
          {DIFFICULTIES.map(d => (
            <button
              key={d}
              onClick={() => setDiffFilter(d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${diffFilter === d ? 'bg-cyan-600/30 border-cyan-400 text-cyan-200' : 'border-slate-700 text-slate-400 hover:border-cyan-500'}`}
            >{d}</button>
          ))}
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-10 h-10 text-purple-400 animate-spin" />
        </div>
      ) : (
        <>
          <div className="text-xs text-slate-400 font-medium">{filtered.length} challenge{filtered.length !== 1 ? 's' : ''}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(challenge => (
              <ChallengeCard
                key={challenge._id}
                challenge={challenge}
                userLevel={userLevel}
                creating={creating === challenge._id}
                onCreateInvite={handleCreate}
                disabled={eventStatus === 'closed'}
              />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <Swords className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-semibold">No challenges found</p>
              <p className="text-sm mt-1">Try adjusting your filters.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
