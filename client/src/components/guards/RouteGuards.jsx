import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const ProtectedRoute = () => {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080f2b]">
        <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export const ProfileCompleteRoute = () => {
  const { user, isProfileComplete } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (!isProfileComplete) return <Navigate to="/signup?step=2" replace />;

  return <Outlet />;
};

export const AdminRoute = () => {
  const { user } = useAuth();
  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#080f2b] p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 text-2xl font-bold mb-4">
          403
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Administrator Access Required</h2>
        <p className="text-slate-400 text-sm max-w-md mb-6">
          You do not have permissions to access the Event Command & Control panel.
        </p>
        <a href="/discover" className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition">
          Return to Networking
        </a>
      </div>
    );
  }
  return <Outlet />;
};
