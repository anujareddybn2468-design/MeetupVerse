import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { eventAPI } from '../api/services';
import { QrCode, ArrowRight, ShieldCheck, Calendar, MapPin } from 'lucide-react';

export const JoinEvent = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const { setEventCode, setEvent } = useEvent();

  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (code) {
      setEventCode(code);
      // Fetch event info
      eventAPI.getEventByCode(code)
        .then(res => {
          setEventData(res.data.event);
          setEvent(res.data.event);
          setLoading(false);
        })
        .catch(() => {
          // fallback preview
          const fallback = {
            code: code.toUpperCase(),
            name: `${code.toUpperCase()} Tech Gathering`,
            description: "Live interactive tech meetup powered by MeetupVerse gamified networking.",
            status: "live",
            participantsCount: 48
          };
          setEventData(fallback);
          setEvent(fallback);
          setLoading(false);
        });
    }
  }, [code, setEventCode, setEvent]);

  const handleJoin = async () => {
    if (!token) {
      // Store eventCode in local storage for auto-join after login
      localStorage.setItem('mv_pending_join', code);
      navigate('/login');
      return;
    }

    setJoining(true);
    try {
      await eventAPI.joinEvent(code);
      navigate('/discover');
    } catch (err) {
      // If mock or already joined, continue
      navigate('/discover');
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-8">
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111c4a] via-[#0d1437] to-[#141039] border border-purple-500/30 shadow-glass text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 mx-auto mb-4 flex items-center justify-center text-white shadow-glow">
          <QrCode className="w-8 h-8" />
        </div>

        <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800">
          Event Invitation Code: {code?.toUpperCase()}
        </span>

        <h1 className="text-2xl font-black text-white mt-4 mb-2">{eventData?.name}</h1>
        <p className="text-xs text-slate-300 mb-6 leading-relaxed">
          {eventData?.description}
        </p>

        <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-black/40 border border-purple-500/20 text-xs mb-6 text-left">
          <div>
            <span className="text-slate-400 block text-[10px]">Status:</span>
            <span className="font-bold text-emerald-400 capitalize">● {eventData?.status || 'Live'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Active Attendees:</span>
            <span className="font-bold text-white">{eventData?.participantsCount || 85} connected</span>
          </div>
        </div>

        <button
          onClick={handleJoin}
          disabled={joining}
          className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-glow disabled:opacity-50"
        >
          <span>{token ? 'Enter Event Experience' : 'Sign In to Join Event'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
