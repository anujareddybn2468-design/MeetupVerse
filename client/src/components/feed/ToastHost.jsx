import React from 'react';
import { Award, Zap, AlertCircle, CheckCircle2, Info } from 'lucide-react';

export const ToastHost = ({ toasts }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed top-16 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isBadge = toast.type === 'badge';
        const isLevel = toast.type === 'level';
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-2xl border shadow-xl flex items-start gap-3 backdrop-blur-md transition-all animate-bounce ${
              isBadge
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-200'
                : isLevel
                ? 'bg-purple-600/30 border-purple-500/50 text-purple-200'
                : isSuccess
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                : isError
                ? 'bg-red-500/20 border-red-500/40 text-red-200'
                : 'bg-slate-800/90 border-slate-700 text-slate-200'
            }`}
          >
            <div className="p-1.5 rounded-xl bg-white/10 shrink-0">
              {isBadge ? (
                <Award className="w-5 h-5 text-amber-400" />
              ) : isLevel ? (
                <Zap className="w-5 h-5 text-purple-400" />
              ) : isSuccess ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : isError ? (
                <AlertCircle className="w-5 h-5 text-red-400" />
              ) : (
                <Info className="w-5 h-5 text-cyan-400" />
              )}
            </div>

            <div className="flex-1 text-xs">
              <div className="font-bold text-white text-sm">{toast.title}</div>
              <div className="text-slate-300 mt-0.5">{toast.message}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
