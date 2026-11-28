import { useEffect, useRef } from 'react';

/**
 * Weak Venue Wi-Fi Fallback: If socket disconnects, polls endpoints every 10s.
 */
export function usePollingFallback(isSocketConnected, pollCallback, intervalMs = 10000) {
  const savedCallback = useRef(pollCallback);

  useEffect(() => {
    savedCallback.current = pollCallback;
  }, [pollCallback]);

  useEffect(() => {
    if (isSocketConnected) return;

    // Immediately poll once
    savedCallback.current();

    const interval = setInterval(() => {
      savedCallback.current();
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isSocketConnected, intervalMs]);
}
