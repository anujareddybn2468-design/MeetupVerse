import React from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import { Zap, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEvent } from '../../context/EventContext';
import { useSocket } from '../../hooks/useSocket';
import { BottomNav } from './BottomNav';
import { EventStatusBanner } from './EventStatusBanner';
import { ToastHost } from '../feed/ToastHost';

export const AppShell = () => {
  const { user, logout } = useAuth();
  const { event, eventStatus } = useEvent();
  const { toasts } = useSocket();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Toast Notifications */}
      <ToastHost toasts={toasts} />

      {/* Event Status Banner */}
      {eventStatus && eventStatus !== 'live' && <EventStatusBanner status={eventStatus} />}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-purple-500/15 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <Link to="/discover" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-glow">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-extrabold gradient-text hidden sm:block">MeetupVerse</span>
          </Link>

          {event && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/15 border border-purple-500/25 text-xs text-purple-200">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
              {event.name}
            </div>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/dashboard" className="flex items-center gap-2 group cursor-pointer">
                <div className={`relative w-8 h-8 rounded-full overflow-hidden border ${user.points >= 500 ? 'legend-gold-frame' : 'border-purple-500/50'}`}>
                  <img src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'} alt={user.fullName} className="w-full h-full object-cover" />
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition">{user.fullName}</div>
                  <div className="text-[11px] text-purple-400">{user.points || 0} pts · Lv {user.level || 1}</div>
                </div>
              </Link>
              <button onClick={handleLogout} title="Log out" className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={() => navigate('/login')} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition">
              Log in
            </button>
          )}
        </div>
      </header>

      {/* Main View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pb-24 sm:pb-8">
        <Outlet />
      </main>

      {/* Bottom Nav for Mobile */}
      <BottomNav />
    </div>
  );
};
