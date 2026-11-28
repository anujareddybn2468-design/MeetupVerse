import api from './client';

export const authAPI = {
  signup: (payload) => api.post('/auth/signup', payload),
  login: (payload) => api.post('/auth/login', payload),
  getMe: () => api.get('/me'),
  updateProfile: (payload) => api.put('/me', payload),
  getSkillsMeta: () => api.get('/meta/skills')
};

export const eventAPI = {
  getEventByCode: (code) => api.get(`/events/${code}`),
  joinEvent: (code) => api.post(`/events/${code}/join`),
  getMatches: (code) => api.get(`/events/${code}/matches`),
  getChallenges: (code) => api.get(`/events/${code}/challenges`),
  getLeaderboard: (code) => api.get(`/events/${code}/leaderboard`)
};

export const sessionAPI = {
  createSession: (payload) => api.post('/sessions', payload),
  acceptSession: (id) => api.post(`/sessions/${id}/accept`),
  declineSession: (id) => api.post(`/sessions/${id}/decline`),
  cancelSession: (id) => api.post(`/sessions/${id}/cancel`),
  getSession: (id) => api.get(`/sessions/${id}`),
  submitHandshake: (id, code) => api.post(`/sessions/${id}/handshake`, { code }),
  requestHint: (id) => api.post(`/sessions/${id}/hint`),
  submitAnswer: (id, payload) => api.post(`/sessions/${id}/submit`, payload)
};

export const userAPI = {
  getHistory: () => api.get('/me/history')
};

export const adminAPI = {
  createEvent: (payload) => api.post('/admin/events', payload),
  getEvents: () => api.get('/admin/events'),
  updateEventStatus: (code, status) => api.put(`/admin/events/${code}/status`, { status }),
  rotateStationCodes: (code) => api.post(`/admin/events/${code}/rotate-stations`),
  importChallenges: (code, challenges) => api.post(`/admin/challenges/import`, { eventCode: code, challenges }),
  getProofs: () => api.get('/admin/proofs'),
  reviewProof: (proofId, action, reason) => api.post(`/admin/proofs/${proofId}/review`, { action, reason }),
  adjustPoints: (payload) => api.post('/admin/points/adjust', payload)
};
