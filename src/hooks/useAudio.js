import { useRef, useCallback } from 'react';

export function useAudio() {
  const ctxRef = useRef(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const playFreq = useCallback((freq, duration = 0.5, type = 'sine') => {
    const c = getCtx();
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime);
    gain.gain.setValueAtTime(0, c.currentTime);
    gain.gain.linearRampToValueAtTime(0.35, c.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
    osc.start(c.currentTime);
    osc.stop(c.currentTime + duration + 0.01);
  }, [getCtx]);

  const playNote = useCallback((noteName, duration = 0.5, type = 'sine') => {
    const FREQS = {
      DO:261.63, RE:293.66, MI:329.63, FA:349.23,
      SOL:392.00, LA:440.00, SI:493.88
    };
    if (FREQS[noteName]) playFreq(FREQS[noteName], duration, type);
  }, [playFreq]);

  const playSuccess = useCallback(() => {
    [523, 659, 784].forEach((f, i) => {
      setTimeout(() => playFreq(f, 0.25), i * 120);
    });
  }, [playFreq]);

  const playError = useCallback(() => {
    playFreq(180, 0.3, 'square');
  }, [playFreq]);

  return { playNote, playFreq, playSuccess, playError };
}