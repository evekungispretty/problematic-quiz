import { useEffect, useState } from 'react';

const MATRIX_CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ01一二三';

function randomChar() {
  return MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
}

const STEPS = [
  'INITIALIZING PERSONALITY MATRIX...',
  'CROSS-REFERENCING EGO INDEX...',
  'SCANNING FOR RED FLAGS...',
  'AUDITING CHARISMA-TO-DAMAGE RATIO...',
  'CONSULTING THE ARCHIVE OF DISASTERS...',
  'CALCULATING PR CONTAINMENT RATING...',
  'MATCHING PATHOLOGY SIGNATURE...',
  'DIAGNOSIS LOCKED. PREPARING REVEAL.',
];

export default function LoadingReveal({ onDone }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [matrixCols, setMatrixCols] = useState([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  // Build matrix rain columns
  useEffect(() => {
    const cols = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      chars: Array.from({ length: 8 }, () => randomChar()),
      speed: 0.4 + Math.random() * 0.8,
      delay: Math.random() * 1.5,
    }));
    setMatrixCols(cols);
  }, []);

  // Scramble matrix chars
  useEffect(() => {
    const interval = setInterval(() => {
      setMatrixCols((prev) =>
        prev.map((col) => ({
          ...col,
          chars: col.chars.map(() => randomChar()),
        }))
      );
    }, 120);
    return () => clearInterval(interval);
  }, []);

  // Step through loading messages
  useEffect(() => {
    const totalDuration = 3200;
    const stepDuration = totalDuration / STEPS.length;

    const stepTimer = setInterval(() => {
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= STEPS.length) {
          clearInterval(stepTimer);
          return prev;
        }
        return next;
      });
    }, stepDuration);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 1.5;
      });
    }, totalDuration / 66);

    const doneTimer = setTimeout(() => {
      setDone(true);
      setTimeout(onDone, 400);
    }, totalDuration + 300);

    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center px-6 transition-opacity duration-400 ${
        done ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Matrix Rain Background */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ opacity: 0.35 }}
        aria-hidden
      >
        <div className="flex justify-around w-full h-full">
          {matrixCols.map((col) => (
            <div
              key={col.id}
              className="matrix-rain flex flex-col gap-1 opacity-70"
              style={{
                animationDelay: `${col.delay}s`,
                fontSize: '11px',
                lineHeight: '1.6',
              }}
            >
              {col.chars.map((ch, i) => (
                <span
                  key={i}
                  style={{
                    opacity: 1 - i * 0.1,
                    color: i === 0 ? '#ffffff' : '#39ff14',
                    textShadow: i === 0 ? '0 0 12px #fff' : '0 0 6px #39ff14',
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Central content */}
      <div className="relative z-10 w-full max-w-lg text-center space-y-8 animate-fade-in">
        {/* Spinning emblem */}
        <div className="relative flex items-center justify-center">
          <div
            className="absolute w-28 h-28 rounded-full border-2 animate-spin-slow"
            style={{ borderColor: 'rgba(255,0,255,0.3)', borderTopColor: '#ff00ff' }}
          />
          <div
            className="absolute w-20 h-20 rounded-full border-2 animate-spin-slow"
            style={{
              borderColor: 'rgba(0,255,255,0.3)',
              borderBottomColor: '#00ffff',
              animationDirection: 'reverse',
              animationDuration: '5s',
            }}
          />
          <span className="text-4xl animate-pulse">☢️</span>
        </div>

        {/* Title */}
        <div>
          <p
            className="font-mono text-xs tracking-[0.3em] uppercase mb-2"
            style={{ color: 'rgba(255,0,255,0.7)' }}
          >
            PATHOLOGY ENGINE v2099
          </p>
          <h2
            className="font-display font-black text-2xl md:text-3xl neon-cyan"
            style={{ letterSpacing: '0.05em' }}
          >
            ANALYZING YOUR DAMAGE
          </h2>
        </div>

        {/* Progress bar */}
        <div className="space-y-3">
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(0,255,255,0.2)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{
                width: `${Math.min(progress, 100)}%`,
                background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
                boxShadow: '0 0 12px rgba(0,255,255,0.6)',
              }}
            />
          </div>
          <p
            className="font-mono text-sm font-medium"
            style={{ color: '#00ffff' }}
          >
            {Math.min(Math.round(progress), 100)}%
          </p>
        </div>

        {/* Scrolling step messages */}
        <div
          className="glass-panel rounded-lg p-4 text-left space-y-1.5 min-h-[160px]"
          style={{ border: '1px solid rgba(57,255,20,0.2)' }}
        >
          {STEPS.slice(0, stepIndex + 1).map((step, i) => (
            <div
              key={i}
              className="flex items-center gap-2 font-mono text-xs"
              style={{
                color: i === stepIndex ? '#39ff14' : 'rgba(57,255,20,0.4)',
                textShadow: i === stepIndex ? '0 0 8px #39ff14' : 'none',
                animation: i === stepIndex ? 'fadeIn 0.3s ease-out' : 'none',
              }}
            >
              <span style={{ color: i === stepIndex ? '#39ff14' : 'rgba(57,255,20,0.3)' }}>
                {i < stepIndex ? '✓' : '▶'}
              </span>
              {step}
              {i === stepIndex && (
                <span className="typing-cursor" />
              )}
            </div>
          ))}
        </div>

        <p
          className="font-mono text-xs tracking-widest"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          DO NOT LOOK AWAY FROM THE SCREEN
        </p>
      </div>
    </div>
  );
}
