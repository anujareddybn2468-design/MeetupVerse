import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, KeyRound, Clock } from 'lucide-react';
import { useCountdown } from '../../hooks/useCountdown';

export const HandshakeCard = ({ session, currentUserId, onSubmit }) => {
  const [inputCode, setInputCode] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(3);

  const { formatted } = useCountdown(300, () => setStatus('expired'));
  const partner = session?.partnerA?._id === currentUserId ? session?.partnerB : session?.partnerA;
  const myCode  = session?.partnerA?._id === currentUserId ? session?.handshakeCodeA : session?.handshakeCodeB;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (attemptsLeft <= 0 || status === 'success') return;
    setStatus('loading');
    setErrorMsg('');
    const result = await onSubmit(inputCode.trim());
    if (result?.success) {
      setStatus('success');
    } else {
      const remaining = attemptsLeft - 1;
      setAttemptsLeft(remaining);
      setErrorMsg(remaining > 0 ? `Wrong code. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.` : 'Too many wrong attempts. Session failed.');
      setStatus(remaining > 0 ? 'error' : 'failed');
      setInputCode('');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-b from-[#111c4a] to-[#0c1238] border border-cyan-500/30 shadow-glass">
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center mx-auto mb-3">
          <ShieldCheck className="w-8 h-8 text-cyan-400" />
        </div>
        <h2 className="text-xl font-bold text-white mb-1">Physical Handshake</h2>
        <p className="text-xs text-slate-400">Find your partner at the venue and exchange 4-digit codes</p>
      </div>

      <div className="flex items-center justify-center gap-2 mb-5 text-sm font-mono font-bold text-cyan-300">
        <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />
        <span>{formatted}</span>
      </div>

      {partner && (
        <div className="p-4 rounded-2xl bg-purple-900/30 border border-purple-500/25 mb-5">
          <div className="text-xs text-slate-400 mb-2 font-semibold uppercase tracking-widest">Your Partner</div>
          <div className="flex items-center gap-3">
            <img src={partner.avatar} alt={partner.fullName} className="w-12 h-12 rounded-xl object-cover border border-purple-500/40" />
            <div>
              <div className="font-bold text-white">{partner.fullName}</div>
              <div className="text-xs text-purple-300">{partner.role} · {partner.college}</div>
              {partner.appearanceHint && (
                <div className="text-xs text-amber-300 mt-1 italic">📍 "{partner.appearanceHint}"</div>
              )}
            </div>
          </div>
          {session?.locationNote && (
            <div className="mt-3 text-xs text-cyan-300/90">🗺️ Meeting point: <em>{session.locationNote}</em></div>
          )}
        </div>
      )}

      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700 mb-5 text-center">
        <div className="text-xs text-slate-400 mb-2 font-semibold uppercase tracking-widest">Your Code (share this)</div>
        <div className="flex items-center justify-center gap-3">
          {String(myCode || '????').split('').map((digit, i) => (
            <div key={i} className="w-12 h-14 rounded-xl bg-gradient-to-b from-purple-600/30 to-purple-900/50 border border-purple-500/50 flex items-center justify-center text-2xl font-black text-white font-mono">
              {digit}
            </div>
          ))}
        </div>
        <p className="text-[10px] text-slate-500 mt-2">Ask your partner to enter this in their app</p>
      </div>

      {status !== 'success' && status !== 'failed' && status !== 'expired' && (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Enter Partner's 4-Digit Code</label>
            <input
              type="text" maxLength={4} minLength={4} pattern="[0-9]{4}" required
              value={inputCode}
              onChange={e => setInputCode(e.target.value.replace(/\D/, ''))}
              placeholder="1234"
              className="input-field text-center text-2xl font-black font-mono tracking-widest"
              disabled={status === 'loading' || attemptsLeft <= 0}
            />
          </div>
          <button type="submit" disabled={status === 'loading' || attemptsLeft <= 0 || inputCode.length !== 4} className="w-full btn-cyan py-3 flex items-center justify-center gap-2">
            <KeyRound className="w-4 h-4" />
            {status === 'loading' ? 'Verifying…' : 'Verify & Start Challenge'}
          </button>
          <div className="text-center text-xs text-slate-500">{attemptsLeft} attempt{attemptsLeft !== 1 ? 's' : ''} remaining</div>
        </form>
      )}

      {status === 'success' && (
        <div className="text-center p-4 rounded-2xl bg-green-500/15 border border-green-500/30 text-green-300">
          <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-green-400" />
          <div className="font-bold">Handshake Verified!</div>
          <div className="text-xs mt-1">Starting challenge arena…</div>
        </div>
      )}
      {(status === 'failed' || status === 'expired') && (
        <div className="text-center p-4 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-300">
          <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-400" />
          <div className="font-bold">{status === 'expired' ? 'Time Expired' : 'Verification Failed'}</div>
          <div className="text-xs mt-1">Session has ended. Return to challenges.</div>
        </div>
      )}
    </div>
  );
};
