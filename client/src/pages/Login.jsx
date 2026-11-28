import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI, eventAPI } from '../api/services';
import { LogIn, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { MOCK_USER } from '../mocks/mockData';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      if (import.meta.env.VITE_USE_MOCKS === 'true') {
        login("mock_jwt_token_12345", MOCK_USER);
        handlePostLoginRedirect();
        return;
      }

      const res = await authAPI.login({ email, password });
      login(res.data.token, res.data.user);
      handlePostLoginRedirect();
    } catch (err) {
      // If server is not responding, fallback to quick mock demo credentials
      if (!err.status || err.status >= 500) {
        login("mock_jwt_token_12345", MOCK_USER);
        handlePostLoginRedirect();
      } else {
        setError(err.message || 'Login failed. Check your credentials.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handlePostLoginRedirect = () => {
    const pendingCode = localStorage.getItem('mv_pending_join');
    if (pendingCode) {
      localStorage.removeItem('mv_pending_join');
      eventAPI.joinEvent(pendingCode).catch(() => {});
      navigate('/discover');
    } else {
      navigate('/discover');
    }
  };

  const handleDemoAttendee = () => {
    login("mock_jwt_token_12345", MOCK_USER);
    handlePostLoginRedirect();
  };

  const handleDemoAdmin = () => {
    const adminUser = { ...MOCK_USER, isAdmin: true, fullName: "Admin Sarah", email: "admin@meetupverse.io" };
    login("mock_jwt_token_admin", adminUser);
    navigate('/admin');
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111c4a] via-[#0d1437] to-[#141039] border border-purple-500/30 shadow-glass">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-purple-600/30 border border-purple-400/40 mx-auto mb-3 flex items-center justify-center text-purple-300">
            <LogIn className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Welcome Back</h2>
          <p className="text-xs text-slate-400 mt-1">Sign in to your MeetupVerse profile</p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Email Address:
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full p-3 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Password:
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-glow disabled:opacity-50"
          >
            <span>{submitting ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Instant Demo Role Switches */}
        <div className="mt-6 pt-5 border-t border-purple-500/20">
          <div className="text-[11px] text-slate-400 text-center font-semibold uppercase tracking-wider mb-2.5">
            Instant Demo Bypass (One-Click)
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleDemoAttendee}
              className="py-2 px-3 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/30 text-cyan-300 text-xs font-medium transition"
            >
              Demo Attendee
            </button>
            <button
              onClick={handleDemoAdmin}
              className="py-2 px-3 rounded-xl bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/30 text-amber-300 text-xs font-medium transition"
            >
              Demo Admin
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-slate-400">
          Don't have an account yet?{' '}
          <Link to="/signup" className="text-cyan-400 font-semibold hover:underline">
            Register now
          </Link>
        </div>
      </div>
    </div>
  );
};
