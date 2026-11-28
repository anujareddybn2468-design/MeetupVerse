import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import { AppShell } from './components/layout/AppShell';
import { ProtectedRoute, ProfileCompleteRoute, AdminRoute } from './components/guards/RouteGuards';

import { Landing } from './pages/Landing';
import { JoinEvent } from './pages/JoinEvent';
import { Login } from './pages/Login';
import { SignupWizard } from './pages/SignupWizard';
import { Profile } from './pages/Profile';
import { Discover } from './pages/Discover';
import { Challenges } from './pages/Challenges';
import { SessionArena } from './pages/SessionArena';
import { Dashboard } from './pages/Dashboard';
import { Leaderboard } from './pages/Leaderboard';
import { ProjectorBoard } from './pages/ProjectorBoard';
import { AdminPanel } from './pages/admin/AdminPanel';
import { ProofQueue } from './pages/admin/ProofQueue';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <EventProvider>
          <Routes>
            {/* Public Standalone Screens */}
            <Route path="/" element={<Landing />} />
            <Route path="/join/:code" element={<JoinEvent />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignupWizard />} />
            <Route path="/board/:code" element={<ProjectorBoard />} />

            {/* Authenticated Screens inside AppShell */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppShell />}>
                <Route path="/profile" element={<Profile />} />

                {/* Profile Complete Guarded Routes */}
                <Route element={<ProfileCompleteRoute />}>
                  <Route path="/discover" element={<Discover />} />
                  <Route path="/challenges" element={<Challenges />} />
                  <Route path="/session/:id" element={<SessionArena />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/leaderboard" element={<Leaderboard />} />
                </Route>

                {/* Admin Only Routes */}
                <Route element={<AdminRoute />}>
                  <Route path="/admin" element={<AdminPanel />} />
                  <Route path="/admin/proofs" element={<ProofQueue />} />
                </Route>
              </Route>
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </EventProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
