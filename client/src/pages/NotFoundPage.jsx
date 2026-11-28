import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <div className="relative mb-6">
        <div className="text-[120px] font-black text-purple-500/20 leading-none select-none">404</div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap className="w-20 h-20 text-purple-400 animate-pulse" />
        </div>
      </div>
      <h1 className="text-2xl font-extrabold text-white mb-2">Page Not Found</h1>
      <p className="text-slate-400 mb-8 max-w-sm">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary flex items-center gap-2">
        <Home className="w-4 h-4" /> Back to Home
      </Link>
    </div>
  );
}
