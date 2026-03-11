import { useState, useEffect, useRef } from 'react';

// ── BOTÓN ──────────────────────────────────────────────
export function Btn({ label, onClick, color = '#1DD1A1', textColor = '#000', disabled = false }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={disabled ? null : onClick}
      style={{
        fontFamily: 'Fredoka One, cursive',
        fontSize: 16,
        padding: '10px 24px',
        borderRadius: 50,
        border: 'none',
        background: color,
        color: textColor,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transform: pressed ? 'scale(0.95)' : 'scale(1)',
        transition: 'transform 0.1s, box-shadow 0.1s',
        boxShadow: pressed ? '0 2px 8px rgba(0,0,0,0.3)' : '0 4px 16px rgba(0,0,0,0.3)',
      }}
    >
      {label}
    </button>
  );
}

// ── CARD ───────────────────────────────────────────────
export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.09)',
      borderRadius: 24,
      padding: 20,
      marginBottom: 16,
      ...style,
    }}>
      {children}
    </div>
  );
}

// ── TÍTULO DE SECCIÓN ──────────────────────────────────
export function SectionTitle({ children, color = 'white' }) {
  return (
    <div style={{
      fontFamily: 'Fredoka One, cursive',
      fontSize: 22,
      color,
      textAlign: 'center',
      marginBottom: 16,
    }}>
      {children}
    </div>
  );
}

// ── CONFETTI ───────────────────────────────────────────
export function Confetti({ active }) {
  const colors = ['#FF6B6B','#FECA57','#1DD1A1','#A29BFE','#48DBFB','#FF9FF3'];
  if (!active) return null;
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:999, overflow:'hidden' }}>
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${10 + Math.random() * 80}%`,
          top: -20,
          width: 8 + Math.random() * 8,
          height: 8 + Math.random() * 8,
          borderRadius: Math.random() > 0.5 ? '50%' : 2,
          background: colors[Math.floor(Math.random() * colors.length)],
          animation: `cfFall ${0.9 + Math.random() * 0.8}s ease-in ${Math.random() * 0.5}s forwards`,
        }} />
      ))}
    </div>
  );
}

// ── ACHIEVEMENT TOAST ──────────────────────────────────
export function AchToast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{
      position: 'fixed',
      top: 70,
      right: 12,
      background: '#1a1a50',
      border: '2px solid #FECA57',
      borderRadius: 20,
      padding: '12px 18px',
      zIndex: 998,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      maxWidth: 260,
      animation: 'slideIn 0.4s cubic-bezier(.175,.885,.32,1.275)',
      boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
    }}>
      <span style={{ fontSize: 28 }}>{toast.emoji}</span>
      <div>
        <div style={{ fontFamily:'Fredoka One, cursive', color:'#FECA57', fontSize: 14 }}>
          ¡Logro desbloqueado!
        </div>
        <div style={{ color:'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }}>
          {toast.title}
        </div>
      </div>
    </div>
  );
}

// ── PROGRESS DOTS ──────────────────────────────────────
export function ProgressDots({ total, results = [] }) {
  return (
    <div style={{ display:'flex', justifyContent:'center', gap: 8, margin: '8px 0' }}>
      {Array.from({ length: total }).map((_, i) => {
        const r = results[i];
        const bg = r === 'ok' ? '#1DD1A1' : r === 'x' ? '#FF6B6B' : 'rgba(255,255,255,0.18)';
        return (
          <div key={i} style={{
            width: 11, height: 11, borderRadius: '50%',
            background: bg,
            boxShadow: r ? `0 0 8px ${bg}` : 'none',
            transition: 'all 0.3s',
          }} />
        );
      })}
    </div>
  );
}