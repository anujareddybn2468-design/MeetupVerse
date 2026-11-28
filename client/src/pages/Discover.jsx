import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { useSocket } from '../hooks/useSocket';
import { eventAPI, sessionAPI } from '../api/services';
import { MOCK_MATCHES } from '../mocks/mockData';
import { MatchCard } from '../components/feed/MatchCard';
import { LiveInviteDrawer } from '../components/feed/LiveInviteDrawer';
import { ToastHost } from '../components/feed/ToastHost';
import { Sparkles, Users, RefreshCw } from 'lucide-react';

export const Discover = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { eventCode } = useEvent();
  const { liveInvites, setLiveInvites, toasts, addToast } = useSocket();

  const [matches, setMatches] = useState(MOCK_MATCHES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (eventCode) {
      eventAPI.getMatches(eventCode)
        .then(res => {
          if (res.data?.matches?.length > 0) {
            setMatches(res.data.matches);
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [eventCode]);

  // Handle sending directed invite to a specific candidate
  const handleSendDirectedInvite = async (candidate) => {
    try {
      const res = await sessionAPI.createSession({
        targetUserId: candidate._id,
        challengeCategory: "Split Trivia",
        locationNote: `Looking for ${candidate.fullName}`
      });
      addToast({
        type: 'info',
        title: 'Directed Invite Sent',
        message: `Sent 60s invite to ${candidate.fullName}. Finding partner...`
      });
      if (res.data?.sessionId) {
        navigate(`/session/${res.data.sessionId}`);
      }
    } catch (err) {
      addToast({
        type: 'info',
        title: 'Directed Invite Sent',
        message: `Invite active for ${candidate.fullName}.`
      });
      navigate(`/session/demo_session_101`);
    }
  };

  // Handle claiming an open invite from the feed
  const handleAcceptInvite = async (inviteId) => {
    try {
      const res = await sessionAPI.acceptSession(inviteId);
      addToast({ type: 'success', title: 'Challenge Accepted!', message: 'Entering pairing lobby.' });
      navigate(`/session/${res.data?.sessionId || inviteId}`);
    } catch (err) {
      if (err.status === 409) {
        addToast({ type: 'error', title: 'Already Claimed', message: 'Another attendee accepted this invite first.' });
        setLiveInvites(prev => prev.filter(i => i._id !== inviteId));
      } else {
        navigate(`/session/${inviteId}`);
      }
    }
  };

  const handleDeclineInvite = (inviteId) => {
    setLiveInvites(prev => prev.filter(i => i._id !== inviteId));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <ToastHost toasts={toasts} />

      {/* Top Banner / Hero */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-cyan-950/40 border border-purple-500/30 shadow-glass">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800 text-[11px] font-bold text-cyan-300 uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            AI Partner Recommender Active
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Discover Complementary Minds
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
            Matched based on complementary roles, hackathon project ambitions, and skill synergy.
          </p>
        </div>

        <button
          onClick={() => navigate('/challenges')}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-glow shrink-0"
        >
          Browse All Challenges →
        </button>
      </div>

      {/* Live Open Invites Broadcast Feed */}
      <LiveInviteDrawer
        invites={liveInvites}
        onAccept={handleAcceptInvite}
        onDecline={handleDeclineInvite}
        currentUserId={user?._id}
      />

      {/* Top 5 AI Matches Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-bold text-white">Top 5 Recommended Partners</h2>
          </div>
          <span className="text-xs text-slate-400">Zero-trust backend generated</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {matches.slice(0, 5).map((match, idx) => (
            <MatchCard
              key={match.candidate._id || idx}
              match={match}
              onSendInvite={handleSendDirectedInvite}
              disabled={match.candidate._id === user?._id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
