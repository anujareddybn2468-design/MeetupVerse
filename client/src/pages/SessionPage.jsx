import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loader2, ArrowLeft } from 'lucide-react';
import { sessionAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../hooks/useSocket';
import { usePollingFallback } from '../hooks/usePollingFallback';
import { WaitingLobby } from '../components/session/WaitingLobby';
import { HandshakeCard } from '../components/session/HandshakeCard';
import { ClueArena } from '../components/session/ClueArena';
import { SessionComplete } from '../components/session/SessionComplete';
import { SessionFailed } from '../components/session/SessionFailed';
import { MOCK_SESSION } from '../mocks/mockData';

export default function SessionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { activeSession, setActiveSession, addToast, isConnected } = useSocket();

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  // ---- Fetch session ----
  const fetchSession = useCallback(async () => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        setSession(MOCK_SESSION);
        return;
      }
      const res = await sessionAPI.getSession(id);
      setSession(res.data.session);
    } catch (err) {
      addToast({ type: 'error', title: 'Error', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [id, addToast]);

  useEffect(() => { fetchSession(); }, [fetchSession]);

  // Merge socket updates
  useEffect(() => {
    if (activeSession && activeSession._id === id) {
      setSession(prev => ({ ...prev, ...activeSession }));
    }
  }, [activeSession, id]);

  // Polling fallback
  usePollingFallback({
    enabled: !isConnected,
    fn: fetchSession,
    intervalMs: 10000,
  });

  // ---- Actions ----
  const handleCancel = async () => {
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') await sessionAPI.cancelSession(id);
      navigate('/challenges');
    } catch (err) {
      addToast({ type: 'error', title: 'Error', message: err.message });
    }
  };

  const handleHandshake = async (partnerCode) => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        setSession(prev => ({ ...prev, state: 'Active' }));
        return { success: true };
      }
      const res = await sessionAPI.submitHandshake(id, partnerCode);
      return res.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const handleRequestHint = async () => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        setSession(prev => ({
          ...prev,
          hints: [...(prev.hints || []), 'Hint: Think about the relationship between the two values.'],
          hintsUsed: (prev.hintsUsed || 0) + 1
        }));
        return;
      }
      const res = await sessionAPI.requestHint(id);
      setSession(prev => ({ ...prev, hints: res.data.hints, hintsUsed: res.data.hintsUsed }));
    } catch (err) {
      addToast({ type: 'error', title: 'Hint Failed', message: err.message });
    }
  };

  const handleSubmitAnswer = async (payload) => {
    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        await new Promise(r => setTimeout(r, 1000));
        const isCorrect = Math.random() > 0.3;
        if (isCorrect) {
          setSession(prev => ({
            ...prev,
            state: 'Completed',
            result: { totalPoints: 25, basePoints: 20, speedBonus: 5, newPartnerBonus: 5, hintPenalty: 0 },
            earnedBadges: []
          }));
        } else {
          addToast({ type: 'error', title: 'Wrong Answer', message: 'Try communicating more with your partner!' });
        }
        return;
      }
      const res = await sessionAPI.submitAnswer(id, payload);
      if (res.data.correct) {
        setSession(prev => ({ ...prev, state: 'Completed', result: res.data.result, earnedBadges: res.data.earnedBadges }));
      } else {
        addToast({ type: 'error', title: 'Incorrect', message: res.data.message || 'Wrong answer. Try again!' });
      }
    } catch (err) {
      addToast({ type: 'error', title: 'Submission Failed', message: err.message });
    }
  };

  const handleQuit = async () => {
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') await sessionAPI.cancelSession(id);
      setSession(prev => ({ ...prev, state: 'Failed', failReason: 'Abandoned by player.' }));
    } catch {}
  };

  // ---- Render by state ----
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-10 h-10 text-purple-400 animate-spin" />
        <p className="text-slate-400 text-sm">Loading session…</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="text-center py-20 text-slate-400">
        <p>Session not found.</p>
        <button onClick={() => navigate('/challenges')} className="mt-4 btn-secondary text-sm flex items-center gap-2 mx-auto">
          <ArrowLeft className="w-4 h-4" /> Back to Challenges
        </button>
      </div>
    );
  }

  const state = session.state;

  return (
    <div className="max-w-2xl mx-auto space-y-4 animate-fade-in">
      {/* Back (only for waiting/failed) */}
      {(state === 'Open' || state === 'Failed' || state === 'Completed') && (
        <button onClick={() => navigate('/challenges')} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition mb-2">
          <ArrowLeft className="w-4 h-4" /> Challenges
        </button>
      )}

      {state === 'Open'      && <WaitingLobby session={session} onCancel={handleCancel} />}
      {state === 'Matched'   && <HandshakeCard session={session} currentUserId={user?._id} onSubmit={handleHandshake} />}
      {state === 'Active'    && (
        <ClueArena
          session={session}
          onSubmitAnswer={handleSubmitAnswer}
          onRequestHint={handleRequestHint}
          onQuit={handleQuit}
          partnerSubmitted={partnerSubmitted}
        />
      )}
      {state === 'PendingReview' && (
        <div className="glass-card p-8 text-center space-y-4">
          <div className="text-5xl">📋</div>
          <h2 className="text-xl font-bold text-white">Submission Under Review</h2>
          <p className="text-sm text-slate-400">Your creative submission has been sent to the event administrator for approval. Points will be awarded once reviewed.</p>
          <button onClick={() => navigate('/dashboard')} className="btn-primary">View Dashboard</button>
        </div>
      )}
      {state === 'Completed' && <SessionComplete session={session} onReturn={() => navigate('/challenges')} />}
      {(state === 'Failed' || state === 'Expired' || state === 'Abandoned') && (
        <SessionFailed session={session} onReturn={() => navigate('/challenges')} />
      )}
    </div>
  );
}
