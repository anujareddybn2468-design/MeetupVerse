import { useEffect, useRef, useState, useCallback } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';

export function useSocket() {
  const { token, user } = useAuth();
  const { eventCode, setEventStatus } = useEvent();
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [liveInvites, setLiveInvites] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((toast) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

  useEffect(() => {
    if (!token && import.meta.env.VITE_USE_MOCKS !== 'true') return;

    const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
    const socket = io(socketUrl, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 10,
      reconnectionDelay: 2000
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      if (eventCode) socket.emit('join:room', `event:${eventCode}`);
      if (user?._id) socket.emit('join:room', `user:${user._id}`);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    // Room: event:<code>
    socket.on('invite:new', (invite) => {
      setLiveInvites(prev => [invite, ...prev.filter(i => i._id !== invite._id)]);
    });

    socket.on('invite:taken', ({ inviteId }) => {
      setLiveInvites(prev => prev.filter(i => i._id !== inviteId));
    });

    socket.on('event:status', (status) => {
      setEventStatus(status);
      addToast({ type: 'info', title: 'Event Status Changed', message: `Event is now ${status.toUpperCase()}` });
    });

    // Room: user:<id>
    socket.on('session:matched', (payload) => {
      setActiveSession(payload);
      addToast({ type: 'success', title: 'Partner Matched!', message: 'Physical handshake initiated. Find your partner!' });
    });

    socket.on('session:started', (payload) => {
      setActiveSession(prev => ({ ...prev, ...payload, state: 'Active' }));
      addToast({ type: 'success', title: 'Challenge Started!', message: 'Collaborate to solve the split clue.' });
    });

    socket.on('session:partnerSubmitted', () => {
      addToast({ type: 'info', title: 'Partner Submitted!', message: 'Your partner has entered an answer.' });
    });

    socket.on('session:completed', (payload) => {
      setActiveSession(prev => ({ ...prev, ...payload, state: 'Completed' }));
    });

    socket.on('session:failed', (payload) => {
      setActiveSession(prev => ({ ...prev, ...payload, state: 'Failed' }));
    });

    socket.on('badge:unlocked', (badge) => {
      addToast({ type: 'badge', title: 'Badge Unlocked!', message: `Earned: ${badge.name}`, badge });
    });

    socket.on('level:up', (level) => {
      addToast({ type: 'level', title: 'Level Up!', message: `You are now Level ${level.level}: ${level.title}` });
    });

    return () => {
      socket.disconnect();
    };
  }, [token, user?._id, eventCode, addToast, setEventStatus]);

  const emit = (event, data) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit(event, data);
    }
  };

  return {
    socket: socketRef.current,
    isConnected,
    liveInvites,
    setLiveInvites,
    activeSession,
    setActiveSession,
    toasts,
    addToast,
    emit
  };
}
