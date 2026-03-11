import { useState, useCallback } from 'react';
import { NOTES } from '../data/musicData';
import { Card, SectionTitle, Btn, ProgressDots } from '../components/UI';
import { useAudio } from '../hooks/useAudio';
import { useGame } from '../hooks/useGame';

// ── PENTAGRAMA ─────────────────────────────────────────
function Staff({ note, showLabel = true }) {
  const LINE_GAP = 16;
  const WIDTH = 320;
  const HEIGHT = 160;
  const STAFF_TOP = 40;
  const NOTE_X = 200;

  // Convierte posición de nota a coordenada Y
  const noteY = STAFF_TOP + (LINE_GAP * 4) - (note.staffPos * LINE_GAP);

  return (
    <div style={{ position:'relative', width: WIDTH, height: HEIGHT, margin:'0 auto' }}>

      {/* 5 líneas del pentagrama */}
      {[0,1,2,3,4].map(i => (
        <div key={i} style={{
          position:'absolute',
          top: STAFF_TOP + i * LINE_GAP,
          left: 30,
          width: WIDTH - 40,
          height: 1.5,
          background: 'rgba(255,255,255,0.3)',
        }} />
      ))}

      {/* Clave de Sol */}
      <div style={{
        position:'absolute',
        top: STAFF_TOP - 8,
        left: 8,
        fontSize: 52,
        color: 'rgba(255,255,255,0.5)',
        lineHeight: 1,
      }}>𝄞</div>

      {/* Línea adicional para DO (debajo del pentagrama) */}
      {note.staffPos < 0 && (
        <div style={{
          position:'absolute',
          top: noteY,
          left: NOTE_X - 18,
          width: 36,
          height: 1.5,
          background: note.color,
        }} />
      )}

      {/* Cabeza de nota */}
      <div style={{
        position:'absolute',
        top: noteY - 9,
        left: NOTE_X - 12,
        width: 24,
        height: 18,
        borderRadius: '50%',
        background: note.color,
        boxShadow: `0 0 14px ${note.color}`,
      }} />

      {/* Plica (línea vertical) */}
      <div style={{
        position:'absolute',
        top: noteY - 9 - LINE_GAP * 3,
        left: NOTE_X + 10,
        width: 2.5,
        height: LINE_GAP * 3,
        background: note.color,
      }} />

      {/* Nombre de la nota */}
      {showLabel && (
        <div style={{
          position:'absolute',
          top: noteY - 10,
          left: NOTE_X + 20,
          fontFamily: 'Fredoka One, cursive',
          fontSize: 18,
          color: note.color,
          background: note.color + '22',
          borderRadius: 20,
          padding: '2px 10px',
          border: `1.5px solid ${note.color}`,
        }}>
          {note.name}
        </div>
      )}
    </div>
  );
}

// ── MODO EXPLORAR ──────────────────────────────────────
function ExploreMode({ lang, playNote }) {
  const [idx, setIdx] = useState(0);
  const note = NOTES[idx];

  const go = (dir) => {
    const next = (idx + dir + NOTES.length) % NOTES.length;
    setIdx(next);
    playNote(NOTES[next].name, 0.8);
  };

  return (
    <div>
      {/* Navegación */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 12 }}>
        <button onClick={() => go(-1)} style={arrowBtn}>◀</button>
        <span style={{ color:'rgba(255,255,255,0.5)', fontFamily:'Fredoka One, cursive' }}>
          {idx + 1} / {NOTES.length}
        </span>
        <button onClick={() => go(1)} style={arrowBtn}>▶</button>
      </div>

      {/* Puntos de navegación */}
      <div style={{ display:'flex', justifyContent:'center', gap: 8, marginBottom: 16 }}>
        {NOTES.map((n, i) => (
          <div
            key={n.name}
            onClick={() => { setIdx(i); playNote(n.name, 0.7); }}
            style={{
              width: i === idx ? 14 : 10,
              height: i === idx ? 14 : 10,
              borderRadius: '50%',
              background: i === idx ? n.color : n.color + '44',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          />
        ))}
      </div>

      {/* Emoji grande */}
      <div style={{ textAlign:'center', fontSize: 80, marginBottom: 12 }}>
        {note.emoji}
      </div>

      {/* Badge con nombre */}
      <div style={{
        display:'flex', alignItems:'baseline', justifyContent:'center',
        gap: 10, marginBottom: 16,
        background: note.color + '22',
        border: `2px solid ${note.color}`,
        borderRadius: 20, padding: '10px 24px',
      }}>
        <span style={{ fontFamily:'Fredoka One, cursive', fontSize: 36, color: note.color }}>
          {note.name}
        </span>
        <span style={{ fontFamily:'Fredoka One, cursive', fontSize: 20, color: note.color + 'aa' }}>
          {lang === 'es' ? note.solEs : note.solPt}
        </span>
      </div>

      {/* Pentagrama */}
      <Card style={{ alignItems:'center' }}>
        <div style={{ color:'rgba(255,255,255,0.5)', fontSize: 12, textAlign:'center', marginBottom: 10 }}>
          {lang === 'es' ? 'Posición en el pentagrama:' : 'Posição na pauta:'}
        </div>
        <Staff note={note} showLabel />
        <div style={{ textAlign:'center', color:'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 8, fontStyle:'italic' }}>
          {note.onLine
            ? (lang === 'es' ? '📌 Esta nota está en una línea' : '📌 Esta nota fica numa linha')
            : note.staffPos < 0
              ? (lang === 'es' ? '📌 Línea adicional (debajo)' : '📌 Linha adicional (abaixo)')
              : (lang === 'es' ? '📌 Esta nota está en un espacio' : '📌 Esta nota fica num espaço')
          }
        </div>
      </Card>

      {/* Botón escuchar */}
      <div style={{ textAlign:'center', marginTop: 8 }}>
        <Btn
          label={`🔊 ${lang === 'es' ? 'Escuchar' : 'Ouvir'} ${note.name}`}
          onClick={() => playNote(note.name, 0.9)}
          color={note.color}
          textColor={note.name === 'LA' ? '#fff' : '#000'}
        />
      </div>
    </div>
  );
}

// ── MODO QUIZ VISUAL ───────────────────────────────────
function VisualQuiz({ lang, playNote, addScore, breakStreak, boom, playSuccess, playError }) {
  const [phase, setPhase]       = useState('idle');
  const [round, setRound]       = useState(0);
  const [quizNote, setQuizNote] = useState(null);
  const [choices, setChoices]   = useState([]);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [results, setResults]   = useState([]);
  const MAX = 7;

  const next = useCallback((r) => {
    if (r >= MAX) { setPhase('done'); return; }
    const note = NOTES[Math.floor(Math.random() * NOTES.length)];
    playNote(note.name, 0.8);
    setQuizNote(note);
    setSelected(null);
    setFeedback('');
    const pool = [...NOTES].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!pool.find(n => n.name === note.name)) pool[0] = note;
    setChoices(pool.sort(() => Math.random() - 0.5));
    setPhase('active');
  }, [playNote]);

  const start = () => { setRound(0); setResults([]); next(0); };

  const pick = (n) => {
    if (selected) return;
    setSelected(n.name);
    const ok = n.name === quizNote.name;
    setResults(prev => [...prev, ok ? 'ok' : 'x']);
    setFeedback(ok
      ? (lang === 'es' ? '✅ ¡Correcto!' : '✅ Correto!')
      : `❌ ${lang === 'es' ? 'Era' : 'Era'} ${quizNote.name}`
    );
    if (ok) { addScore(10); boom(); playSuccess(); }
    else    { breakStreak(); playError(); }
    setTimeout(() => { const nr = round + 1; setRound(nr); next(nr); }, 1500);
  };

  return (
    <div>
      {phase === 'idle' && (
        <Card style={{ textAlign:'center' }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>🎼</div>
          <div style={{ color:'rgba(255,255,255,0.6)', marginBottom: 20, fontFamily:'Fredoka One, cursive' }}>
            {lang === 'es'
              ? '¡Mira la nota en el pentagrama y elige el nombre!'
              : 'Vê a nota na pauta e escolhe o nome!'}
          </div>
          <Btn label={lang === 'es' ? '▶ Empezar' : '▶ Começar'} onClick={start} color="#1DD1A1" textColor="#003d2e" />
        </Card>
      )}

      {phase === 'done' && (
        <Card style={{ textAlign:'center' }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>🏆</div>
          <div style={{ fontFamily:'Fredoka One, cursive', fontSize: 22, color:'#FECA57', marginBottom: 16 }}>
            {lang === 'es' ? '¡Quiz completado!' : 'Quiz completo!'}
          </div>
          <ProgressDots total={MAX} results={results} />
          <div style={{ marginTop: 16 }}>
            <Btn label={lang === 'es' ? '▶ Jugar de nuevo' : '▶ De novo'} onClick={start} color="#1DD1A1" textColor="#003d2e" />
          </div>
        </Card>
      )}

      {phase === 'active' && quizNote && (
        <div>
          <ProgressDots total={MAX} results={results} />

          <Card style={{ textAlign:'center' }}>
            <Staff note={quizNote} showLabel={!!selected} />
            <button
              onClick={() => playNote(quizNote.name, 0.8)}
              style={{ background:'none', border:'1px solid rgba(255,255,255,0.2)', borderRadius: 50, color:'rgba(255,255,255,0.6)', padding:'4px 14px', fontSize: 13, fontFamily:'Fredoka One, cursive', cursor:'pointer', marginTop: 8 }}
            >
              🔊 {lang === 'es' ? 'Escuchar de nuevo' : 'Ouvir de novo'}
            </button>
          </Card>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10, marginBottom: 12 }}>
            {choices.map(n => {
              let bg = 'rgba(255,255,255,0.06)';
              let bc = n.color + '55';
              if (selected) {
                if (n.name === quizNote.name) { bg = 'rgba(29,209,161,0.28)'; bc = '#1DD1A1'; }
                else if (n.name === selected) { bg = 'rgba(255,107,107,0.28)'; bc = '#FF6B6B'; }
                else bc = 'rgba(255,255,255,0.06)';
              }
              return (
                <button key={n.name} onClick={() => pick(n)} style={{
                  fontFamily:'Fredoka One, cursive', fontSize: 22,
                  padding: 16, borderRadius: 16,
                  border: `2.5px solid ${bc}`,
                  background: bg, color:'white', cursor:'pointer',
                  transition:'all 0.2s',
                }}>
                  {n.emoji} {n.name}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div style={{
              textAlign:'center', fontFamily:'Fredoka One, cursive', fontSize: 22,
              color: feedback.startsWith('✅') ? '#1DD1A1' : '#FF6B6B',
            }}>
              {feedback}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── PANTALLA PRINCIPAL ─────────────────────────────────
const arrowBtn = {
  background: 'none', border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: 50, color: 'rgba(255,255,255,0.6)',
  padding: '6px 14px', fontSize: 18,
  fontFamily: 'Fredoka One, cursive', cursor: 'pointer',
};

export default function NotesScreen() {
  const { lang, addScore, breakStreak, boom } = useGame();
  const { playNote, playSuccess, playError } = useAudio();
  const [mode, setMode] = useState('explore');

  const MODES = [
    { id:'explore', label: lang === 'es' ? '🔍 Explorar' : '🔍 Explorar' },
    { id:'visual',  label: lang === 'es' ? '👁 Quiz Visual' : '👁 Quiz Visual' },
  ];

  return (
    <div style={{ padding: 16 }}>
      {/* Selector de modo */}
      <div style={{ display:'flex', gap: 8, justifyContent:'center', marginBottom: 16, flexWrap:'wrap' }}>
        {MODES.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            fontFamily:'Fredoka One, cursive', fontSize: 14,
            padding:'6px 16px', borderRadius: 50,
            border: `2px solid ${mode === m.id ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.12)'}`,
            background: mode === m.id ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.03)',
            color: mode === m.id ? 'white' : 'rgba(255,255,255,0.5)',
            cursor:'pointer',
          }}>
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'explore' && <ExploreMode lang={lang} playNote={playNote} />}
      {mode === 'visual'  && <VisualQuiz  lang={lang} playNote={playNote} addScore={addScore} breakStreak={breakStreak} boom={boom} playSuccess={playSuccess} playError={playError} />}
    </div>
  );
}