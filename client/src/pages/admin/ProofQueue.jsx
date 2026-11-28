import React, { useState } from 'react';
import { adminAPI } from '../../api/services';
import { FileCheck, Check, X, ArrowLeft, Image, User, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ProofQueue = () => {
  const navigate = useNavigate();

  const [proofs, setProofs] = useState([
    {
      _id: "proof_01",
      challengeTitle: "Startup in 60s & Sticker Selfie",
      teamMembers: [
        { fullName: "Jamie Parker", role: "Frontend" },
        { fullName: "Elena Rostova", role: "AI/ML" }
      ],
      pitchText: "NeuroCanvas: An intelligent prompt-to-SVG whiteboard combining client-side real-time vector rendering with fast multimodal inference.",
      photoUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
      submittedAt: "5 minutes ago",
      status: "pending"
    },
    {
      _id: "proof_02",
      challengeTitle: "Startup in 60s & Sticker Selfie",
      teamMembers: [
        { fullName: "Liam Chen", role: "Full-stack" },
        { fullName: "Devon Zhang", role: "DevOps" }
      ],
      pitchText: "ClusterKite: Automated zero-trust canary deployments configured directly from GitHub PR markdown checklists.",
      photoUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80",
      submittedAt: "12 minutes ago",
      status: "pending"
    }
  ]);

  const [reviewingId, setReviewingId] = useState(null);

  const handleAction = async (id, action) => {
    setReviewingId(id);
    try {
      await adminAPI.reviewProof(id, action, `Admin ${action}ed`);
      setProofs(proofs.filter(p => p._id !== id));
    } catch (e) {
      setProofs(proofs.filter(p => p._id !== id));
    } finally {
      setReviewingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/admin')}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Admin Command
        </button>
        <span className="text-xs text-amber-400 font-semibold">Category 6 Photo & Pitch Queue</span>
      </div>

      <div className="p-6 rounded-3xl bg-[#111c4a]/50 border border-purple-500/20 shadow-glass">
        <div className="flex items-center gap-2 mb-4">
          <FileCheck className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white">Pending Proof Submissions ({proofs.length})</h2>
        </div>

        {proofs.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs">
            🎉 All photo and pitch submissions have been reviewed!
          </div>
        ) : (
          <div className="space-y-4">
            {proofs.map((item) => (
              <div key={item._id} className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-purple-500/30 flex flex-col md:flex-row gap-5 items-start justify-between">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-cyan-400 bg-cyan-950/80 px-2.5 py-0.5 rounded-full border border-cyan-800">
                      {item.challengeTitle}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.submittedAt}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300">
                    <strong>Team Members:</strong> {item.teamMembers.map(m => `${m.fullName} (${m.role})`).join(' & ')}
                  </div>

                  <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/20 text-xs text-purple-200 italic">
                    "{item.pitchText}"
                  </div>

                  {item.photoUrl && (
                    <div className="mt-2">
                      <a href={item.photoUrl} target="_blank" rel="noreferrer" className="inline-block">
                        <img
                          src={item.photoUrl}
                          alt="Badge Proof"
                          className="h-28 w-44 rounded-xl object-cover border border-purple-400/40 hover:opacity-90 transition"
                        />
                      </a>
                    </div>
                  )}
                </div>

                {/* Review Action Buttons */}
                <div className="flex md:flex-col gap-2 w-full md:w-auto shrink-0 justify-end">
                  <button
                    onClick={() => handleAction(item._id, 'approve')}
                    disabled={reviewingId === item._id}
                    className="flex-1 md:flex-none py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition shadow-glow"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve Proof</span>
                  </button>

                  <button
                    onClick={() => handleAction(item._id, 'reject')}
                    disabled={reviewingId === item._id}
                    className="flex-1 md:flex-none py-2 px-4 rounded-xl bg-red-600/30 hover:bg-red-600/50 text-red-200 border border-red-500/40 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
