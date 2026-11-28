import React, { useState } from 'react';
import { Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';

export const HintDrawer = ({ hints = [], hintsUsed = 0, onRequestHint }) => {
  const [open, setOpen] = useState(false);
  const maxHints = 2;
  const canRequest = hintsUsed < maxHints;

  return (
    <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 overflow-hidden">
      <button type="button" onClick={() => setOpen(p => !p)} className="w-full px-4 py-3 flex items-center justify-between text-left">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-semibold text-amber-300">Hints</span>
          <span className="text-xs text-slate-500">({hintsUsed}/{maxHints} used · -25% pts each)</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3">
          {hints.map((hint, i) => (
            <div key={i} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2">
              <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
              <span>{hint}</span>
            </div>
          ))}
          {canRequest ? (
            <button type="button" onClick={onRequestHint} className="w-full py-2.5 px-4 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-semibold transition flex items-center justify-center gap-2">
              <Lightbulb className="w-3.5 h-3.5" /> Reveal Hint (-25% pts)
            </button>
          ) : (
            <div className="text-center text-xs text-slate-500 py-2">Maximum hints used.</div>
          )}
        </div>
      )}
    </div>
  );
};
