import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, AlertCircle, Loader2, FileText, Camera } from 'lucide-react';
import { adminAPI } from '../api/services';
import { MOCK_PROOFS } from '../mocks/mockData';

export default function AdminProofsPage() {
  const [proofs, setProofs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        if (import.meta.env.VITE_USE_MOCKS === 'true') {
          await new Promise(r => setTimeout(r, 400));
          setProofs(MOCK_PROOFS);
        } else {
          const res = await adminAPI.getProofs();
          setProofs(res.data.proofs || []);
        }
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleReview = async (proofId, action, reason = '') => {
    setReviewing(proofId + action);
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') {
        await adminAPI.reviewProof(proofId, action, reason);
      }
      setProofs(prev => prev.map(p => p._id === proofId ? { ...p, status: action === 'approve' ? 'approved' : 'rejected', reviewReason: reason } : p));
      setRejectReason('');
    } catch (err) {
      setError(err.message);
    } finally {
      setReviewing(null);
    }
  };

  const pending = proofs.filter(p => p.status === 'pending');
  const reviewed = proofs.filter(p => p.status !== 'pending');

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 mb-1">
          <FileText className="w-6 h-6 text-amber-400" /> Proof Review Queue
        </h1>
        <p className="text-sm text-slate-400">{pending.length} pending · {reviewed.length} reviewed</p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="w-10 h-10 text-purple-400 animate-spin" /></div>
      ) : (
        <>
          {/* Pending */}
          {pending.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-amber-400 uppercase tracking-widest">Pending Review</h2>
              {pending.map(proof => (
                <div key={proof._id} className="glass-card p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-400 mb-0.5">Session ID: {proof.sessionId}</div>
                      <div className="text-sm font-bold text-white">{proof.challengeTitle}</div>
                      <div className="text-xs text-purple-300 mt-0.5">{proof.submitterName} & {proof.partnerName}</div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">Pending</span>
                  </div>

                  {/* Pitch Text */}
                  {proof.pitchText && (
                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                      <div className="text-xs font-semibold text-cyan-400 mb-1.5 flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" /> Elevator Pitch</div>
                      <p className="text-sm text-slate-200 leading-relaxed">{proof.pitchText}</p>
                    </div>
                  )}

                  {/* Photo */}
                  {proof.photoUrl && (
                    <div>
                      <div className="text-xs font-semibold text-cyan-400 mb-1.5 flex items-center gap-1.5"><Camera className="w-3.5 h-3.5" /> Proof Photo</div>
                      <img src={proof.photoUrl} alt="Proof" className="rounded-xl max-h-48 object-cover border border-slate-700" />
                    </div>
                  )}

                  {/* Reject reason input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Rejection Reason (required to reject)</label>
                    <input
                      value={rejectReason}
                      onChange={e => setRejectReason(e.target.value)}
                      placeholder="e.g. Insufficient effort / unclear submission"
                      className="input-field text-xs"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleReview(proof._id, 'approve')}
                      disabled={reviewing === proof._id + 'approve'}
                      className="flex-1 btn-cyan text-xs py-2.5 flex items-center justify-center gap-2"
                    >
                      {reviewing === proof._id + 'approve' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                      Approve & Award Points
                    </button>
                    <button
                      onClick={() => { if (!rejectReason.trim()) { alert('Please provide a rejection reason.'); return; } handleReview(proof._id, 'reject', rejectReason); }}
                      disabled={reviewing === proof._id + 'reject'}
                      className="flex-1 bg-red-600/20 hover:bg-red-600/35 border border-red-500/30 text-red-300 text-xs py-2.5 rounded-xl font-semibold transition flex items-center justify-center gap-2"
                    >
                      {reviewing === proof._id + 'reject' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <XCircle className="w-3.5 h-3.5" />}
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Reviewed */}
          {reviewed.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Reviewed</h2>
              {reviewed.map(proof => (
                <div key={proof._id} className={`p-4 rounded-xl border ${proof.status === 'approved' ? 'bg-green-500/10 border-green-500/25' : 'bg-red-500/10 border-red-500/25'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-white">{proof.challengeTitle}</div>
                      <div className="text-xs text-slate-400">{proof.submitterName} & {proof.partnerName}</div>
                    </div>
                    <span className={`text-xs font-bold capitalize px-2 py-1 rounded-full border ${proof.status === 'approved' ? 'text-green-400 border-green-500/40 bg-green-500/15' : 'text-red-400 border-red-500/40 bg-red-500/15'}`}>
                      {proof.status}
                    </span>
                  </div>
                  {proof.reviewReason && <p className="text-xs text-slate-400 mt-1.5 italic">{proof.reviewReason}</p>}
                </div>
              ))}
            </div>
          )}

          {proofs.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No submissions to review.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
