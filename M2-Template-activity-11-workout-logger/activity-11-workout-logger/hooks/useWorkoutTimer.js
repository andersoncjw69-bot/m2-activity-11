import { useCallback, useEffect, useRef, useState } from 'react';

export function useWorkoutTimer() {
  const [status, setStatus] = useState('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const statusRef = useRef('idle');
  const startTimeRef = useRef(null);
  const runStartedAtRef = useRef(null);
  const activeMsRef = useRef(0);

  const updateStatus = useCallback((nextStatus) => {
    statusRef.current = nextStatus;
    setStatus(nextStatus);
  }, []);

  const elapsedAt = useCallback((now) => {
    if (runStartedAtRef.current === null) {
      return activeMsRef.current;
    }
    return activeMsRef.current + (now - runStartedAtRef.current);
  }, []);

  useEffect(() => {
    if (status !== 'running') {
      return undefined;
    }

    const updateElapsed = () => setElapsedMs(elapsedAt(Date.now()));
    updateElapsed();
    const interval = setInterval(updateElapsed, 250);
    return () => clearInterval(interval);
  }, [elapsedAt, status]);

  useEffect(() => () => {
    statusRef.current = 'idle';
  }, []);

  const start = useCallback(() => {
    if (statusRef.current !== 'idle') {
      return;
    }

    const now = Date.now();
    startTimeRef.current = new Date(now);
    runStartedAtRef.current = now;
    activeMsRef.current = 0;
    setElapsedMs(0);
    updateStatus('running');
  }, [updateStatus]);

  const pause = useCallback(() => {
    if (statusRef.current !== 'running') {
      return;
    }

    const now = Date.now();
    activeMsRef.current = elapsedAt(now);
    runStartedAtRef.current = null;
    setElapsedMs(activeMsRef.current);
    updateStatus('paused');
  }, [elapsedAt, updateStatus]);

  const resume = useCallback(() => {
    if (statusRef.current !== 'paused') {
      return;
    }

    runStartedAtRef.current = Date.now();
    updateStatus('running');
  }, [updateStatus]);

  const stop = useCallback(() => {
    if (statusRef.current === 'idle') {
      return null;
    }

    const now = Date.now();
    const activeMs = elapsedAt(now);
    const session = {
      startTime: startTimeRef.current,
      endTime: new Date(now),
      activeMs,
    };

    startTimeRef.current = null;
    runStartedAtRef.current = null;
    activeMsRef.current = 0;
    setElapsedMs(0);
    updateStatus('idle');
    return session;
  }, [elapsedAt, updateStatus]);

  return {
    status,
    elapsedMs,
    start,
    pause,
    resume,
    stop,
  };
}
