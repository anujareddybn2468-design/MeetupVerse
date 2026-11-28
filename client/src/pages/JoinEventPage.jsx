import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { QrCode, Users, Calendar, AlertCircle, CheckCircle2, Zap, ArrowRight, Loader2 } from 'lucide-react';
import { eventAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { MOCK_EVENT } from '../mocks/mockData';

const STATUS_CONFIG = {
  live:   { label: 'Live',   color: 'text-green-400 bg-green-500/15 border-green-500/30', dot: 'bg-green-400 animate-ping' },
  frozen: { label: 'Frozen', color: 'text-blue-400 bg-blue-500/15 border-blue-500/30',   dot: 'bg-blue-400' },
  closed: { label: 'Closed', color: 'text-red-400 bg-red-500/15 border-red-500/30',      dot: 'bg-red-400' },
};

export default function JoinEventPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const { setEventCode, setEvent } = useEvent();

  const [event, setLocalEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState('');
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (import.meta.env.VITE_USE_MOCKS === 'true') {
          await new Promise(r => setTimeout(r, 600));
          setLocalEvent({ ...MOCK_EVENT, code });
        } else {
          const res = await eventAPI.getEventByCode(code);
          setLocalEvent(res.data.event);
        }
      } catch {
        setError('Event not found. Please check the code and try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [code]);

  const handleJoin = async () => {
    if (!token) {
      navigate(`/login`, { state: { from: `/join/${code}` } });
      return;
    }
    setJoining(true);
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') {
        await eventAPI.joinEvent(code);
      }
      setEventCode(code);
      setEvent(event);
      setJoined(true);
      setTimeout(() => navigate('/discover'), 1200);
    } catch (err) {
      setError(err.message || 'Failed to join event. Please try again.');
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-purple-400 animate-spin mx-auto mb-3" />
          <p className="text-slate-400">Loading event…</p>
        </div>
      </div>
    );
  }

  const statusCfg = STATUS_CONFIG[event?.status] || STATUS_CONFIG.live;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-sm">
        <div className="text-center mb-7">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-glow">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold gradient-text">MeetupVerse</span>
          </Link>
          <div className="text-5xl mb-3">🎉</div>
          <h1 className="text-2xl font-bold text-white">You're Invited!</h1>
          <p className="text-sm text-slate-400 mt-1">An event awaits your arrival</p>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> <span>{error}</span>
          </div>
        )}

        {joined && (
          <div className="mb-5 flex items-center gap-2.5 p-3.5 rounded-xl bg-green-500/15 border border-green-500/30 text-green-300 text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Joined! Redirecting to Discover…</span>
          </div>
        )}

        {event && (
          <div className="glass-card p-6 space-y-5">
            {/* Event Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-1">Event Code: {code}</div>
                <h2 className="text-xl font-extrabold text-white leading-snug">{event.name}</h2>
                {event.description && (
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">{event.description}</p>
                )}
              </div>
              <div className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${statusCfg.color}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`} />
                {statusCfg.label}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <Users className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                <div className="text-lg font-bold text-white">{event.participantsCount || '—'}</div>
                <div className="text-[10px] text-slate-400">Participants</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <QrCode className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <div className="text-lg font-bold text-white">{code}</div>
                <div className="text-[10px] text-slate-400">Event Code</div>
              </div>
            </div>

            {/* Closed Warning */}
            {event.status === 'closed' && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs">
                ⚠️ This event is closed. You may still view the final leaderboard.
              </div>
            )}

            {/* Action */}
            {!joined && (
              <button
                onClick={handleJoin}
                disabled={joining || event.status === 'closed'}
                className="btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2 group"
              >
                {joining ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Joining…</>
                ) : (
                  <>{token ? 'Join Event' : 'Log in & Join Event'} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            )}

            {!token && (
              <p className="text-center text-xs text-slate-500">
                Don't have an account?{' '}
                <Link to={`/signup`} className="text-cyan-400 hover:text-cyan-300 transition">Sign up free</Link>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
