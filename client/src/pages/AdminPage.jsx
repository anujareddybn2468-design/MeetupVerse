import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Plus, QrCode, Play, Pause, XCircle, RefreshCw,
  Upload, Users, BarChart2, AlertCircle, CheckCircle2, Loader2, ChevronRight
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { adminAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { MOCK_EVENT } from '../mocks/mockData';

const STATUS_ACTIONS = {
  draft:  [{ label: 'Go Live',  status: 'live',   icon: Play,   cls: 'btn-cyan' }],
  live:   [{ label: 'Freeze',   status: 'frozen', icon: Pause,  cls: 'btn-secondary' }, { label: 'Close', status: 'closed', icon: XCircle, cls: 'bg-red-600/30 hover:bg-red-600/50 border border-red-500/40 text-red-300 px-4 py-2 rounded-xl text-sm font-semibold transition' }],
  frozen: [{ label: 'Go Live',  status: 'live',   icon: Play,   cls: 'btn-cyan' }, { label: 'Close', status: 'closed', icon: XCircle, cls: 'bg-red-600/30 hover:bg-red-600/50 border border-red-500/40 text-red-300 px-4 py-2 rounded-xl text-sm font-semibold transition' }],
  closed: [],
};

export default function AdminPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newForm, setNewForm] = useState({ name: '', description: '' });
  const [showCreate, setShowCreate] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);
  const [rotatingStations, setRotatingStations] = useState(null);
  const [importJson, setImportJson] = useState('');
  const [importCode, setImportCode] = useState('');
  const [importStatus, setImportStatus] = useState('');
  const [adjForm, setAdjForm] = useState({ userId: '', points: 0, reason: '' });
  const [adjStatus, setAdjStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        if (import.meta.env.VITE_USE_MOCKS === 'true') {
          setEvents([{ ...MOCK_EVENT, status: 'live', participantsCount: 142 }]);
        } else {
          const res = await adminAPI.getEvents();
          setEvents(res.data.events || []);
        }
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') {
        const res = await adminAPI.createEvent(newForm);
        setEvents(prev => [res.data.event, ...prev]);
      } else {
        setEvents(prev => [{ ...newForm, code: 'EVT' + Date.now().toString().slice(-4), status: 'draft', participantsCount: 0 }, ...prev]);
      }
      setNewForm({ name: '', description: '' });
      setShowCreate(false);
    } catch (err) { setError(err.message); }
    finally { setCreating(false); }
  };

  const handleStatusChange = async (code, status) => {
    setActionLoading(code + status);
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') await adminAPI.updateEventStatus(code, status);
      setEvents(prev => prev.map(e => e.code === code ? { ...e, status } : e));
    } catch (err) { setError(err.message); }
    finally { setActionLoading(null); }
  };

  const handleRotate = async (code) => {
    setRotatingStations(code);
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') await adminAPI.rotateStationCodes(code);
      alert('Station codes rotated successfully.');
    } catch (err) { setError(err.message); }
    finally { setRotatingStations(null); }
  };

  const handleImport = async (e) => {
    e.preventDefault();
    setImportStatus('loading');
    try {
      const parsed = JSON.parse(importJson);
      if (!Array.isArray(parsed)) throw new Error('JSON must be an array of challenge objects.');
      if (import.meta.env.VITE_USE_MOCKS !== 'true') await adminAPI.importChallenges(importCode, parsed);
      setImportStatus('success');
      setImportJson('');
    } catch (err) {
      setImportStatus('error:' + (err.message || 'Invalid JSON'));
    }
  };

  const handleAdjust = async (e) => {
    e.preventDefault();
    setAdjStatus('loading');
    try {
      if (import.meta.env.VITE_USE_MOCKS !== 'true') await adminAPI.adjustPoints(adjForm);
      setAdjStatus('success');
      setAdjForm({ userId: '', points: 0, reason: '' });
    } catch (err) { setAdjStatus('error:' + err.message); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Shield className="w-6 h-6 text-purple-400" /> Admin Panel
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">Event Command & Control</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <Link to="/admin/proofs" className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5">
            Review Proofs <ChevronRight className="w-3.5 h-3.5" />
          </Link>
          <button onClick={() => setShowCreate(p => !p)} className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> New Event
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      {/* Create Event Form */}
      {showCreate && (
        <div className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Create New Event</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Event Name *</label>
              <input required value={newForm.name} onChange={e => setNewForm(p => ({ ...p, name: e.target.value }))} placeholder="TechConnect 2026" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Description</label>
              <textarea rows={2} value={newForm.description} onChange={e => setNewForm(p => ({ ...p, description: e.target.value }))} placeholder="Event description…" className="input-field resize-none" />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={creating} className="btn-primary flex items-center gap-2 text-sm">
                {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Create
              </button>
              <button type="button" onClick={() => setShowCreate(false)} className="btn-secondary text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Events List */}
      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="w-10 h-10 text-purple-400 animate-spin" /></div>
      ) : (
        <div className="space-y-4">
          {events.map(ev => (
            <div key={ev.code} className="glass-card p-5 space-y-4">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <div className="text-xs text-cyan-400 font-mono font-bold mb-0.5">{ev.code}</div>
                  <h3 className="text-lg font-extrabold text-white">{ev.name}</h3>
                  {ev.description && <p className="text-sm text-slate-400 mt-0.5">{ev.description}</p>}
                </div>
                <div className={`px-2.5 py-1 rounded-full text-xs font-bold border capitalize ${ev.status === 'live' ? 'text-green-400 bg-green-500/15 border-green-500/30' : ev.status === 'frozen' ? 'text-blue-400 bg-blue-500/15 border-blue-500/30' : ev.status === 'closed' ? 'text-red-400 bg-red-500/15 border-red-500/30' : 'text-slate-400 bg-slate-800 border-slate-700'}`}>
                  {ev.status}
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1.5 text-slate-400"><Users className="w-4 h-4" /> {ev.participantsCount || 0} participants</div>
              </div>

              {/* QR Code */}
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white rounded-xl">
                  <QRCodeSVG value={`${window.location.origin}/join/${ev.code}`} size={80} level="M" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Join URL:</div>
                  <div className="font-mono text-xs text-cyan-300">{window.location.origin}/join/{ev.code}</div>
                  <div className="text-xs text-slate-400 mt-1.5">Projector:</div>
                  <a href={`/board/${ev.code}`} target="_blank" rel="noreferrer" className="text-xs text-purple-300 hover:text-purple-200 font-mono transition">{window.location.origin}/board/{ev.code}</a>
                </div>
              </div>

              {/* Status Actions */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-purple-500/15">
                {(STATUS_ACTIONS[ev.status] || []).map(act => (
                  <button
                    key={act.status}
                    onClick={() => handleStatusChange(ev.code, act.status)}
                    disabled={actionLoading === ev.code + act.status}
                    className={`${act.cls} flex items-center gap-1.5 text-xs py-2 px-3 disabled:opacity-50`}
                  >
                    {actionLoading === ev.code + act.status ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <act.icon className="w-3.5 h-3.5" />}
                    {act.label}
                  </button>
                ))}
                <button
                  onClick={() => handleRotate(ev.code)}
                  disabled={rotatingStations === ev.code}
                  className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                >
                  {rotatingStations === ev.code ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                  Rotate Stations
                </button>
              </div>
            </div>
          ))}

          {events.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <Shield className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No events yet. Create your first event above.</p>
            </div>
          )}
        </div>
      )}

      {/* Import Challenges */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Upload className="w-4 h-4 text-cyan-400" /> Import Challenge Seed Data
        </h3>
        <form onSubmit={handleImport} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Event Code</label>
            <input required value={importCode} onChange={e => setImportCode(e.target.value.toUpperCase())} placeholder="TC2026" className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Challenge JSON Array</label>
            <textarea rows={6} required value={importJson} onChange={e => setImportJson(e.target.value)} placeholder='[{"title":"...", "category":"Logic & Puzzles", "difficulty":"Easy", ...}]' className="input-field font-mono text-xs resize-none" />
          </div>
          <button type="submit" disabled={importStatus === 'loading'} className="btn-cyan text-sm flex items-center gap-2">
            {importStatus === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />} Import Challenges
          </button>
          {importStatus === 'success' && <div className="text-green-400 text-xs flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Imported successfully!</div>}
          {importStatus.startsWith('error:') && <div className="text-red-400 text-xs">{importStatus.replace('error:', '')}</div>}
        </form>
      </div>

      {/* Manual Point Adjustment */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-gold" /> Manual Point Adjustment
        </h3>
        <form onSubmit={handleAdjust} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">User ID</label>
              <input required value={adjForm.userId} onChange={e => setAdjForm(p => ({ ...p, userId: e.target.value }))} placeholder="user_id_here" className="input-field text-xs" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Points (±)</label>
              <input type="number" required value={adjForm.points} onChange={e => setAdjForm(p => ({ ...p, points: parseInt(e.target.value) || 0 }))} className="input-field text-xs" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Audit Reason *</label>
              <input required value={adjForm.reason} onChange={e => setAdjForm(p => ({ ...p, reason: e.target.value }))} placeholder="Admin correction - reason" className="input-field text-xs" />
            </div>
          </div>
          <button type="submit" disabled={adjStatus === 'loading'} className="btn-primary text-sm flex items-center gap-2">
            {adjStatus === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : null} Apply Adjustment
          </button>
          {adjStatus === 'success' && <div className="text-green-400 text-xs flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Points adjusted.</div>}
          {adjStatus.startsWith('error:') && <div className="text-red-400 text-xs">{adjStatus.replace('error:', '')}</div>}
        </form>
      </div>
    </div>
  );
}
