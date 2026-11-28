import { useState, useEffect } from 'react';

export function useCountdown(targetTimestampOrDurationSec, onExpire) {
  const [secondsLeft, setSecondsLeft] = useState(() => {
    if (typeof targetTimestampOrDurationSec === 'number' && targetTimestampOrDurationSec < 100000) {
      return targetTimestampOrDurationSec;
    }
    const targetMs = new Date(targetTimestampOrDurationSec).getTime();
    const diff = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    return isNaN(diff) ? 0 : diff;
  });

  useEffect(() => {
    let timer;
    if (secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            if (onExpire) onExpire();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [secondsLeft, onExpire]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return { secondsLeft, formatted, isExpired: secondsLeft <= 0 };
}
