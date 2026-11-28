import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Swords, Trophy, User, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const BottomNav = () => {
  const { user } = useAuth();

  const navItems = [
    { label: 'Discover', to: '/discover', icon: Compass },
    { label: 'Challenges', to: '/challenges', icon: Swords },
    { label: 'Leaderboard', to: '/leaderboard', icon: Trophy },
    { label: 'Profile', to: '/dashboard', icon: User },
  ];

  if (user?.isAdmin) {
    navItems.push({ label: 'Admin', to: '/admin', icon: Shield });
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0d1437]/95 backdrop-blur-md border-t border-purple-500/20 px-2 py-2 sm:hidden">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center py-1 px-3 rounded-xl transition text-xs font-medium ${
                  isActive
                    ? 'text-cyan-300 bg-purple-600/20 shadow-cyanGlow'
                    : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
