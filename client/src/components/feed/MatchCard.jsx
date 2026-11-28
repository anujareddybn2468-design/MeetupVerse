import React, { useState } from 'react';
import { Send, Sparkles, MessageSquare, MapPin, Briefcase, GraduationCap } from 'lucide-react';

export const MatchCard = ({ match, onSendInvite, disabled }) => {
  const { candidate, score, reason, icebreakers } = match;
  const [invited, setInvited] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const handleInvite = () => {
    if (disabled || invited) return;
    setInvited(true);
    setCooldown(60);
    onSendInvite(candidate);

    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setInvited(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="relative rounded-2xl bg-gradient-to-br from-[#111c4a] via-[#0d1437] to-[#141039] border border-purple-500/25 p-4 sm:p-5 shadow-glass flex flex-col justify-between hover:border-purple-500/40 transition">
      {/* Match Score Badge */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600/30 to-cyan-500/30 border border-cyan-400/40 text-xs font-bold text-cyan-300 shadow-cyanGlow">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>{score}% Match</span>
      </div>

      <div>
        {/* Profile Header */}
        <div className="flex items-center gap-3 mb-3">
          <img
            src={candidate.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"}
            alt={candidate.fullName}
            className="w-13 h-13 rounded-2xl object-cover border border-purple-400/40 shadow-glow"
          />
          <div>
            <h3 className="font-bold text-white text-base leading-snug">{candidate.fullName}</h3>
            <div className="flex items-center gap-2 text-xs text-purple-300 font-medium">
              <span className="flex items-center gap-1">
                <Briefcase className="w-3 h-3" />
                {candidate.role}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <GraduationCap className="w-3 h-3" />
                {candidate.college || "Independent"}
              </span>
            </div>
          </div>
        </div>

        {/* Appearance Hint */}
        {candidate.appearanceHint && (
          <div className="mb-3 px-3 py-1.5 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-slate-300 flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
            <span className="italic">Spot them: "{candidate.appearanceHint}"</span>
          </div>
        )}

        {/* AI Synergy Reason */}
        <div className="mb-3 p-3 rounded-xl bg-purple-600/10 border border-purple-500/30 text-xs text-purple-200">
          <strong className="text-cyan-300 font-semibold block mb-0.5">Why you match:</strong>
          {reason}
        </div>

        {/* Skills Chips */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {candidate.skills?.slice(0, 4).map((sk, idx) => (
            <span
              key={idx}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-medium border ${
                sk.name === candidate.strongestSkill
                  ? 'bg-purple-600/30 border-purple-400 text-purple-200'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              {sk.name} {sk.level && `(${sk.level[0]})`}
            </span>
          ))}
        </div>

        {/* Icebreakers */}
        {icebreakers && icebreakers.length > 0 && (
          <div className="space-y-1.5 mb-4">
            <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
              <MessageSquare className="w-3 h-3 text-cyan-400" />
              Suggested Icebreakers:
            </div>
            {icebreakers.map((question, qIdx) => (
              <div key={qIdx} className="text-xs text-slate-300 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 italic">
                "{question}"
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={handleInvite}
        disabled={disabled || invited}
        className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition shadow-lg ${
          invited
            ? 'bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-glow border border-purple-400/40'
        }`}
      >
        <Send className="w-3.5 h-3.5" />
        {invited ? `Invite Sent (${cooldown}s)` : 'Send Directed Invite (60s)'}
      </button>
    </div>
  );
};
