import { useState } from 'react';
import { GameProvider, useGame } from './src/hooks/useGame';
import { Confetti, AchToast } from './src/components/UI';
import PianoScreen from './src/screens/PianoScreen';
import NotesScreen from './src/screens/NotesScreen';

const TABS = [
  { id:'piano', emoji:'🎹', labelEs:'Piano',  labelPt:'Piano'  },
  { id:'notes', emoji:'🎼', labelEs:'Notas',  labelPt:'Notas'  },
];

function AppInner() {
  const { lang, setLang, score, streak, toast, confetti } = useGame();
  const [tab, setTab] = useState('piano');

  return (
    <div style={{
      minHeight: '100vh',
      background: '#07071a',
      color: 'white',
      fontFamily: 'Nunito, sans-serif',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: 'Nunito', sans-serif; }
        @keyframes cfFall {
          0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        @keyframes slideIn {
          from { transform: translateX(110%); opacity: 0; }
          to   { transform: translateX(0); opacity: 1; }
        }
      `}</style>

      <Confetti active={confetti} />
      <AchToast toast={toast} />

      {/* HEADER */}
      <div style={{
        background: '#0f0f2e',
        borderBottom: '1px solid rgba(255,255,255,0.09)',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{
          fontFamily: 'Fredoka One, cursive',
          fontSize: 24,
          background: 'linear-gradient(135deg,#FF6B6B,#FECA57,#1DD1A1,#A29BFE)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          🎵 Musicita
        </div>

        <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
          {/* Score */}
          <div style={{
            background: 'rgba(254,202,87,0.1)',
            border: '1.5px solid rgba(254,202,87,0.35)',
            borderRadius: 50, padding: '4px 12px',
            fontFamily: 'Fredoka One, cursive',
            color: '#FECA57', fontSize: 14,
          }}>
            ⭐ {score}
          </div>
          {/* Streak */}
          <div style={{
            background: 'rgba(255,107,107,0.1)',
            border: '1.5px solid rgba(255,107,107,0.35)',
            borderRadius: 50, padding: '4px 12px',
            fontFamily: 'Fredoka One, cursive',
            color: '#FF6B6B', fontSize: 14,
          }}>
            🔥 {streak}
          </div>
          {/* Lang toggle */}
          <button
            onClick={() => setLang(lang === 'es' ? 'pt' : 'es')}
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: 'none', borderRadius: 50,
              padding: '5px 10px', cursor: 'pointer', fontSize: 18,
            }}
          >
            {lang === 'es' ? '🇪🇸' : '🇧🇷'}
          </button>
        </div>
      </div>

      {/* CONTENIDO */}
      <div style={{ maxWidth: 860, margin: '0 auto', paddingBottom: 80 }}>
        {tab === 'piano' && <PianoScreen />}
        {tab === 'notes' && <NotesScreen />}
      </div>

      {/* TAB BAR */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: '#0f0f2e',
        borderTop: '1px solid rgba(255,255,255,0.09)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '8px 0 12px',
      }}>
        {TABS.map(t => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                padding: '4px 20px',
              }}
            >
              <span style={{ fontSize: active ? 26 : 22, transition: 'font-size 0.2s' }}>
                {t.emoji}
              </span>
              <span style={{
                fontFamily: 'Fredoka One, cursive',
                fontSize: 11,
                color: active ? '#FECA57' : 'rgba(255,255,255,0.4)',
              }}>
                {lang === 'es' ? t.labelEs : t.labelPt}
              </span>
              {active && (
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#FECA57' }} />
              )}
            </button>
          );
        })}
      </div>

    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AppInner />
    </GameProvider>
  );
}