import React from 'react';
import { RankRow } from './RankRow';

export const PinnedSelfRank = ({ selfEntry }) => {
  if (!selfEntry) return null;

  return (
    <div className="fixed bottom-14 sm:hidden left-0 right-0 z-30 p-2 bg-[#090e2b]/95 backdrop-blur-md border-t border-cyan-400/40 shadow-glass">
      <div className="max-w-md mx-auto">
        <div className="text-[10px] font-bold text-cyan-300 uppercase tracking-widest px-2 mb-1">
          Your Live Standing
        </div>
        <RankRow entry={selfEntry} isCurrentUser={true} />
      </div>
    </div>
  );
};
