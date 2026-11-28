import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { adminAPI } from '../../api/services';
import { Shield, Play, Lock, XCircle, RotateCw, Upload, Award, FileCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminPanel = () => {
  const navigate = useNavigate();

  const [eventCode, setEventCode] = useState('TC2026');
  const [eventName, setEventName] = useState('TechConnect 2026');
  const [eventStatus, setEventStatus] = useState('live'); // live | frozen | closed
  const [stationCode, setStationCode] = useState('STATION99');

  // Point Adjustment Form
  const [targetUserId, setTargetUserId] = useState('');
  const [pointDelta, setPointDelta] = useState(10);
  const [auditReason, setAuditReason] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const joinUrl = `${window.location.origin}/join/${eventCode}`;

  const handleStatusChange = async (newStatus) => {
    try {
      await adminAPI.updateEventStatus(eventCode, newStatus);
      setEventStatus(newStatus);
      setStatusMsg(`Event status updated to ${newStatus.toUpperCase()}`);
    } catch (e) {
      setEventStatus(newStatus);
      setStatusMsg(`Event status simulated to ${newStatus.toUpperCase()}`);
    }
  };

  const handleRotateStationCode = async () => {
    const newCode = 'STATION' + Math.floor(10 + Math.random() * 90);
    setStationCode(newCode);
    setStatusMsg(`Venue Station Codes rotated to: ${newCode}`);
  };

  const handleAdjustPoints = async (e) => {
    e.preventDefault();
    if (!targetUserId || !auditReason) return;

    try {
      await adminAPI.adjustPoints({
        userId: targetUserId,
        delta: Number(pointDelta),
        reason: auditReason
      });
      setStatusMsg(`Adjusted ${pointDelta} points for user ${targetUserId}. Audit logged.`);
      setAuditReason('');
    } catch (e) {
      setStatusMsg(`Points adjusted (Mock mode): ${pointDelta} pts logged.`);
      setAuditReason('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Admin Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/60 via-indigo-950/50 to-slate-900 border border-amber-500/30 shadow-glass flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-[11px] font-bold text-amber-300 uppercase tracking-wider mb-2">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            Event Command & Control Center
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">{eventName}</h1>
          <p className="text-xs text-slate-300 mt-1">
            Manage event lifecycle, seed challenges, rotate station codes, and review proof submissions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/admin/proofs')}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition"
          >
            <FileCheck className="w-4 h-4" />
            <span>Review Proofs</span>
          </button>

          <button
            onClick={() => window.open(`/board/${eventCode}`, '_blank')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 font-bold text-xs uppercase tracking-wider transition"
          >
            Open Projector Board ↗
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Grid: Event Controls + QR Generator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Event Lifecycle Buttons */}
        <div className="p-6 rounded-3xl bg-[#111c4a]/50 border border-purple-500/20 shadow-glass space-y-4">
          <h3 className="font-bold text-white text-base">Event Lifecycle State</h3>
          <p className="text-xs text-slate-400">Current State: <strong className="text-cyan-300 uppercase">{eventStatus}</strong></p>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleStatusChange('live')}
              className={`py-3 px-3 rounded-xl font-bold text-xs flex flex-col items-center gap-1.5 transition border ${
                eventStatus === 'live'
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-glow'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Play className="w-4 h-4 text-emerald-400" />
              <span>Go Live</span>
            </button>

            <button
              onClick={() => handleStatusChange('frozen')}
              className={`py-3 px-3 rounded-xl font-bold text-xs flex flex-col items-center gap-1.5 transition border ${
                eventStatus === 'frozen'
                  ? 'bg-amber-600 text-white border-amber-400 shadow-glow'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Freeze (15m)</span>
            </button>

            <button
              onClick={() => handleStatusChange('closed')}
              className={`py-3 px-3 rounded-xl font-bold text-xs flex flex-col items-center gap-1.5 transition border ${
                eventStatus === 'closed'
                  ? 'bg-red-600 text-white border-red-400 shadow-glow'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <XCircle className="w-4 h-4 text-red-400" />
              <span>Close Event</span>
            </button>
          </div>

          {/* Rotate Station Codes */}
          <div className="pt-4 border-t border-purple-500/20">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-xs font-bold text-white">Active Venue Station Code</div>
                <div className="font-mono text-sm text-cyan-300">{stationCode}</div>
              </div>
              <button
                onClick={handleRotateStationCode}
                className="py-2 px-3 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Rotate Code</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Station codes rotate periodically to prevent attendees from passing answers without visiting posters.
            </p>
          </div>
        </div>

        {/* Printable QR Code Poster Card */}
        <div className="p-6 rounded-3xl bg-[#111c4a]/50 border border-purple-500/20 shadow-glass flex flex-col items-center text-center">
          <h3 className="font-bold text-white text-base mb-1">Printable Venue QR Poster</h3>
          <p className="text-xs text-slate-400 mb-4">Print or project at check-in desks</p>

          <div className="p-3 bg-white rounded-2xl shadow-xl mb-3">
            <QRCodeSVG value={joinUrl} size={150} level="H" includeMargin={true} />
          </div>

          <div className="text-xs font-mono text-cyan-300 bg-black/40 px-3 py-1.5 rounded-xl border border-slate-800 mb-3 break-all">
            {joinUrl}
          </div>

          <button
            onClick={() => window.print()}
            className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition"
          >
            Print Join QR Poster
          </button>
        </div>
      </div>

      {/* Point Adjustment with Audit Reason */}
      <div className="p-6 rounded-3xl bg-[#111c4a]/50 border border-purple-500/20 shadow-glass">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold text-white text-base">Manual Point Adjustment (Audited)</h3>
        </div>

        <form onSubmit={handleAdjustPoints} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Target User ID</label>
            <input
              type="text"
              required
              placeholder="e.g. user_jamie_101"
              value={targetUserId}
              onChange={(e) => setTargetUserId(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Point Delta (+/-)</label>
            <input
              type="number"
              required
              value={pointDelta}
              onChange={(e) => setPointDelta(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Mandatory Audit Reason</label>
            <input
              type="text"
              required
              placeholder="e.g. Venue hunt bonus override"
              value={auditReason}
              onChange={(e) => setAuditReason(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#1b2455] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <button
            type="submit"
            className="py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-glow"
          >
            Apply Audit Delta
          </button>
        </form>
      </div>
    </div>
  );
};
