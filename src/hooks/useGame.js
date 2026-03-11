import { createContext, useContext, useState, useCallback } from 'react';

const GameCtx = createContext(null);

export function GameProvider({ children }) {
  const [lang, setLang]       = useState('es');
  const [score, setScore]     = useState(0);
  const [streak, setStreak]   = useState(0);
  const [unlocked, setUnlocked] = useState([]);
  const [toast, setToast]     = useState(null);
  const [confetti, setConfetti] = useState(false);

  const boom = useCallback(() => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 2000);
  }, []);

  const unlock = useCallback((id, title, emoji) => {
    setUnlocked(prev => {
      if (prev.includes(id)) return prev;
      setToast({ id, title, emoji });
      setTimeout(() => setToast(null), 3000);
      return [...prev, id];
    });
  }, []);

  const addScore = useCallback((pts) => {
    setScore(s => s + pts);
    setStreak(s => s + 1);
  }, []);

  const breakStreak = useCallback(() => setStreak(0), []);

  return (
    <GameCtx.Provider value={{
      lang, setLang,
      score, streak,
      unlocked, toast, confetti,
      addScore, breakStreak, boom, unlock,
    }}>
      {children}
    </GameCtx.Provider>
  );
}

export const useGame = () => useContext(GameCtx);