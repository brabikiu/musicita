import { useState } from 'react';
import { NOTES, INSTRUMENTS } from '../data/musicData';
import { Card, SectionTitle, Btn } from '../components/UI';
import { useAudio } from '../hooks/useAudio';
import { useGame } from '../hooks/useGame';

export default function PianoScreen() {
  const { lang } = useGame();
  const { playNote } = useAudio();
  const [instrument, setInstrument] = useState(INSTRUMENTS[0]);
  const [lastNote, setLastNote] = useState(null);
  const [pressed, setPressed] = useState(null);

  const handleKey = (note) => {
    playNote(note.name, 0.6, instrument.type);
    setLastNote(note);
    setPressed(note.name);
    setTimeout(() => setPressed(null), 200);
  };

  return (
    <div style={{ padding: 16 }}>

      {/* Selector de instrumento */}
      <Card>
        <SectionTitle>🎵 {lang === 'es' ? 'Elige tu instrumento' : 'Escolhe o instrumento'}</SectionTitle>
        <div style={{ display:'flex', gap: 8, justifyContent:'center', flexWrap:'wrap' }}>
          {INSTRUMENTS.map(inst => (
            <button
              key={inst.id}
              onClick={() => setInstrument(inst)}
              style={{
                fontFamily: 'Fredoka One, cursive',
                padding: '10px 16px',
                borderRadius: 16,
                border: `2px solid ${instrument.id === inst.id ? '#FECA57' : 'rgba(255,255,255,0.12)'}`,
                background: instrument.id === inst.id ? 'rgba(254,202,87,0.2)' : 'rgba(255,255,255,0.04)',
                color: instrument.id === inst.id ? '#FECA57' : 'rgba(255,255,255,0.6)',
                cursor: 'pointer',
                fontSize: 14,
              }}
            >
              {inst.emoji} {inst.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Teclas del piano */}
      <Card>
        <SectionTitle>🎹 Piano — {instrument.emoji} {instrument.label}</SectionTitle>
        <div style={{ display:'flex', justifyContent:'center', gap: 6, flexWrap:'wrap' }}>
          {NOTES.map(note => (
            <button
              key={note.name}
              onPointerDown={() => handleKey(note)}
              style={{
                width: 70,
                height: 150,
                borderRadius: 14,
                border: 'none',
                background: note.color,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingBottom: 12,
                transform: pressed === note.name ? 'scaleY(0.93) translateY(4px)' : 'scale(1)',
                filter: pressed === note.name ? 'brightness(0.8)' : 'none',
                boxShadow: pressed === note.name
                  ? '0 2px 6px rgba(0,0,0,0.4)'
                  : '0 8px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.5)',
                transition: 'transform 0.08s, filter 0.08s',
              }}
            >
              <span style={{ fontSize: 22 }}>{note.emoji}</span>
              <span style={{
                fontFamily: 'Fredoka One, cursive',
                fontSize: 14,
                color: note.name === 'LA' ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.75)',
                marginTop: 4,
              }}>
                {note.name}
              </span>
            </button>
          ))}
        </div>

        {/* Feedback */}
        <div style={{ textAlign:'center', height: 44, display:'flex', alignItems:'center', justifyContent:'center', marginTop: 12 }}>
          {lastNote && (
            <span style={{
              fontFamily: 'Fredoka One, cursive',
              fontSize: 24,
              color: lastNote.color,
            }}>
              {lastNote.emoji} {lastNote.name}
            </span>
          )}
        </div>
      </Card>

    </div>
  );
}