import React, { createContext, useContext, useState, useEffect } from 'react';
import { eventAPI } from '../api/services';
import { MOCK_EVENT } from '../mocks/mockData';

const EventContext = createContext(null);

export const EventProvider = ({ children }) => {
  const [eventCode, setEventCode] = useState(() => localStorage.getItem('mv_event_code') || "TC2026");
  const [event, setEvent] = useState(() => import.meta.env.VITE_USE_MOCKS === 'true' ? MOCK_EVENT : null);
  const [loading, setLoading] = useState(false);
  const [eventStatus, setEventStatus] = useState("live"); // live | frozen | closed

  useEffect(() => {
    if (eventCode) {
      localStorage.setItem('mv_event_code', eventCode);
      if (import.meta.env.VITE_USE_MOCKS !== 'true') {
        eventAPI.getEventByCode(eventCode)
          .then(res => {
            setEvent(res.data.event);
            setEventStatus(res.data.event.status || 'live');
          })
          .catch(() => {
            // fallback gracefully
            setEvent(MOCK_EVENT);
          });
      } else {
        setEvent(MOCK_EVENT);
      }
    }
  }, [eventCode]);

  return (
    <EventContext.Provider value={{ eventCode, setEventCode, event, setEvent, eventStatus, setEventStatus }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvent = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error("useEvent must be used within an EventProvider");
  return context;
};
