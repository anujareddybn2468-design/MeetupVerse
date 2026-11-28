import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Loader2, Compass, Sparkles, AlertCircle } from 'lucide-react';
import { eventAPI, sessionAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { useSocket } from '../hooks/useSocket';
import { MatchCard } from '../components/feed/MatchCard';
import { LiveInviteDrawer } from '../components/feed/LiveInviteDrawer';
import { MOCK_MATCHES, MOCK_INVITES } from '../mocks/mockData';

export default function DiscoverPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { eventCode, eventStatus } = useEvent();
  const { liveInvites, setLiveInvites, addToast } = useSocket();

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchMatches = useCallback(async () => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        await new Promise(r => setTimeout(r, 700));
        setMatches(MOCK_MATCHES);
        setLiveInvites(MOCK_INVITES);
      } else {
        const res = await eventAPI.getMatches(eventCode);
        setMatches(res.data.matches || []);
      }
    } catch (err) {
      setError(err.message || 'Failed to load recommendations.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [eventCode, setLiveInvites]);

  useEffect(() => { fetchMatches(); }, [fetchMatches]);

  const handleRefresh = () => {
    setRefreshing(true);
    setError('');
    fetchMatches();
  };

  const handleSendInvite = async (candidate) => {
    try {
      navigate('/challenges', { state: { targetUserId: candidate._id, targetName: candidate.fullName } });
    } catch (err) {
      addToast({ type: 'error', title: 'Error', message: err.message });
    }
  };

  const handleAcceptInvite = async (inviteId) => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        addToast({ type: 'success', title: 'Invite Accepted', message: 'Session matched! Finding your partner…' });
        setLiveInvites(prev => prev.filter(i => i._id !== inviteId));
        navigate('/session/mock_session_1');
        return;
      }
      const res = await sessionAPI.acceptSession(inviteId);
      setLiveInvites(prev => prev.filter(i => i._id !== inviteId));
      navigate(`/session/${res.data.session._id}`);
    } catch (err) {
      addToast({ type: 'error', title: 'Failed to Accept', message: err.message });
    }
  };

  const handleDeclineInvite = (inviteId) => {
    setLiveInvites(prev => prev.filter(i => i._id !== inviteId));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Compass className="w-5 h-5 text-cyan-400" />
            <h1 className="text-2xl font-extrabold text-white">Discover People</h1>
          </div>
          <p className="text-sm text-slate-400">AI-matched networking partners based on your tech profile</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Frozen banner */}
      {eventStatus === 'frozen' && (
        <div className="p-3.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-300 text-sm flex items-center gap-2.5">
          🔒 Event is frozen. Leaderboard is locked for final reveal.
        </div>
      )}

      {/* Live Invites */}
      {liveInvites.length > 0 && (
        <LiveInviteDrawer
          invites={liveInvites}
          onAccept={handleAcceptInvite}
          onDecline={handleDeclineInvite}
          currentUserId={user?._id}
        />
      )}

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center py-20 gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full border-4 border-purple-500/20 border-t-cyan-400 animate-spin" />
            <Sparkles className="w-5 h-5 text-purple-400 absolute inset-0 m-auto" />
          </div>
          <p className="text-slate-400 text-sm animate-pulse">AI analyzing your profile for matches…</p>
        </div>
      )}

      {/* Matches */}
      {!loading && matches.length === 0 && !error && (
        <div className="text-center py-16 text-slate-400">
          <Compass className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="font-semibold">No matches yet</p>
          <p className="text-sm mt-1">Try refreshing or complete your tech profile for better recommendations.</p>
        </div>
      )}

      {!loading && matches.length > 0 && (
        <>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-slate-300">Top {matches.length} AI-Recommended Partners</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {matches.map((match, i) => (
              <MatchCard
                key={match.candidate._id || i}
                match={match}
                onSendInvite={handleSendInvite}
                disabled={eventStatus === 'closed'}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
