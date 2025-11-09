import { useState, useEffect, useRef } from 'react';

export type KioskState = 'idle' | 'activating' | 'detecting' | 'recognizing' | 'success' | 'error';

export const useKioskState = () => {
  const [state, setState] = useState<KioskState>('idle');
  const [countdown, setCountdown] = useState(10);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const resetKiosk = () => {
    setState('idle');
    setCountdown(10);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const startCountdown = () => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          resetKiosk();
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
    timeoutRef.current = timer;
  };

  useEffect(() => {
    if (state === 'success') {
      startCountdown();
    }
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [state]);

  return {
    state,
    setState,
    countdown,
    resetKiosk
  };
};