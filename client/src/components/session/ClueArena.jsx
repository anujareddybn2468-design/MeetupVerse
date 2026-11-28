import React, { useState } from 'react';
import { Clock, Send, AlertCircle, CheckCircle2, LogOut, FileText, Camera } from 'lucide-react';
import { HintDrawer } from './HintDrawer';
import { normalizeAnswer } from '../../utils/scoring';
import { useCountdown } from '../../hooks/useCountdown';

export const ClueArena = ({
  session,
  onSubmitAnswer,
  onRequestHint,
  onQuit,
  partnerSubmitted = false
}) => {
  const [answerInput, setAnswerInput] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [pitchText, setPitchText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);

  const challenge = session?.challenge || {};
  const timeLimit = session?.timeLimitSec || 120;
  const { formatted, isExpired } = useCountdown(timeLimit, onQuit);

  const isCreativeCategory = challenge.category === "Creative / Photo";
  const normalizedPreview = normalizeAnswer(answerInput);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isCreativeCategory) {
      if (!pitchText.trim()) return;
      setSubmitting(true);
      await onSubmitAnswer({ pitchText, photoUrl });
      setSubmitting(false);
      return;
    }

    if (!normalizedPreview) return;
    setSubmitting(true);
    setAttemptsUsed((prev) => prev + 1);
    await onSubmitAnswer({ answer: normalizedPreview });
    setSubmitting(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-5 sm:p-7 rounded-3xl bg-gradient-to-b from-[#111c4a] via-[#0d1437] to-[#141039] border border-cyan-500/30 shadow-glass">
      {/* Top Session Bar */}
      <div className="flex items-center justify-between border-b border-purple-500/20 pb-4 mb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-full border border-cyan-800/60">
            {challenge.category || "Split Challenge"}
          </span>
          <h2 className="text-xl font-bold text-white mt-1">{challenge.title}</h2>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-400">Time Left</div>
          <div className="font-mono text-lg font-extrabold text-cyan-300 flex items-center gap-1 justify-end">
            <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />
            {formatted}
          </div>
        </div>
      </div>

      {/* Partner Status Pill */}
      {partnerSubmitted && (
        <div className="mb-4 p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Partner has entered an answer! Submit yours to verify match.</span>
        </div>
      )}

      {/* Challenge Instructions */}
      <div className="p-3.5 rounded-2xl bg-purple-950/30 border border-purple-500/20 text-xs text-slate-300 mb-5 leading-relaxed">
        <strong className="text-purple-300 block mb-1">Collaborative Objective:</strong>
        {challenge.instructions || "Talk with your partner. You have one half of the puzzle, and they have the other half. Combine your clues verbally!"}
      </div>

      {/* STRICT SPLIT CLUE BOX (Isolated Payload) */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-[#1b2455] to-[#121638] border-2 border-cyan-400/50 shadow-cyanGlow mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">
            Your Private Clue (Keep Screen Private)
          </span>
          <span className="text-[10px] text-slate-400 italic">Do not show screen directly</span>
        </div>
        <div className="text-base sm:text-lg font-mono font-bold text-white p-3 rounded-xl bg-black/40 border border-white/10 break-words">
          {session?.clue || "Awaiting clue synchronization..."}
        </div>
      </div>

      {/* Answer Submission Area */}
      {isCreativeCategory ? (
        <form onSubmit={handleSubmit} className="space-y-4 mb-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Elevator Pitch (Combining both skills):
            </label>
            <textarea
              required
              rows={3}
              value={pitchText}
              onChange={(e) => setPitchText(e.target.value)}
              placeholder="e.g. A real-time microservice UI designed for high-frequency trading analytics..."
              className="w-full p-3 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Badge Selfie / Proof Image URL (Optional):
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://... (or demo image link)"
                className="flex-1 p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !pitchText.trim()}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-glow disabled:opacity-40"
          >
            {submitting ? 'Submitting to Admin Queue...' : 'Submit Pitch for Review'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 mb-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Joint Answer:
              </label>
              {normalizedPreview && (
                <div className="text-[11px] text-cyan-300 font-mono">
                  Normalized: <span className="bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/80 font-bold">{normalizedPreview}</span>
                </div>
              )}
            </div>

            <input
              type="text"
              required
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              placeholder="Type answer or computed code..."
              className="w-full p-3 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-sm font-mono focus:outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !normalizedPreview}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-cyanGlow disabled:opacity-40 flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Validating...' : 'Submit Joint Solution'}
          </button>
        </form>
      )}

      {/* Hint Drawer */}
      <HintDrawer
        hints={session?.hints || []}
        hintsUsed={session?.hintsUsed || 0}
        onRequestHint={onRequestHint}
      />

      {/* Bottom Quit Button */}
      <div className="mt-6 pt-4 border-t border-purple-500/20 flex justify-between items-center">
        <span className="text-[11px] text-slate-400">3 incorrect attempts will fail the challenge.</span>
        <button
          onClick={onQuit}
          className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          Abandon Challenge
        </button>
      </div>
    </div>
  );
};
