import { useState, useEffect } from 'react';
import GlitchText from './GlitchText';

const FLOATING_WORDS = [
  'EGO', 'CHAOS', 'POWER', 'DRAMA', 'HUBRIS',
  'CONTROL', 'INFLUENCE', 'NOTORIETY', 'LEVERAGE', 'SPECTACLE',
];

export default function LandingPage({ onStart }) {
  const [floaters, setFloaters] = useState([]);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    setFloaters(
      FLOATING_WORDS.map((word, i) => ({
        word,
        x: 5 + Math.random() * 88,
        y: 5 + Math.random() * 88,
        opacity: 0.04 + Math.random() * 0.06,
        size: 10 + Math.random() * 16,
        delay: i * 0.6,
      }))
    );
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16 overflow-hidden">

      {/* Floating background words */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        {floaters.map((f, i) => (
          <span
            key={i}
            className="absolute font-display font-black select-none animate-float"
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              opacity: f.opacity,
              fontSize: `${f.size}px`,
              color: i % 3 === 0 ? '#ff00ff' : i % 3 === 1 ? '#00ffff' : '#39ff14',
              animationDelay: `${f.delay}s`,
              letterSpacing: '0.15em',
              transform: 'translate(-50%, -50%)',
            }}
          >
            {f.word}
          </span>
        ))}
      </div>

      {/* Corner decorations */}
      <div className="fixed top-0 left-0 w-20 h-20 pointer-events-none" aria-hidden>
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: '#ff00ff', opacity: 0.5 }} />
      </div>
      <div className="fixed top-0 right-0 w-20 h-20 pointer-events-none" aria-hidden>
        <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: '#00ffff', opacity: 0.5 }} />
      </div>
      <div className="fixed bottom-0 left-0 w-20 h-20 pointer-events-none" aria-hidden>
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: '#39ff14', opacity: 0.4 }} />
      </div>
      <div className="fixed bottom-0 right-0 w-20 h-20 pointer-events-none" aria-hidden>
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: '#ff00ff', opacity: 0.4 }} />
      </div>

      {/* Header badge */}
      <div className="animate-slide-up" style={{ animationDelay: '0s' }}>
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
          style={{
            background: 'rgba(255,0,255,0.08)',
            border: '1px solid rgba(255,0,255,0.25)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta animate-pulse" />
          <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(255,0,255,0.8)' }}>
            SATIRE ENGINE ONLINE // EST. 2099
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>

      {/* Main title */}
      <div
        className="text-center space-y-4 max-w-4xl mx-auto animate-slide-up"
        style={{ animationDelay: '0.1s' }}
      >
        <p
          className="font-mono text-xs md:text-sm tracking-[0.4em] uppercase mb-4"
          style={{ color: 'rgba(0,255,255,0.6)' }}
        >
          ☢ &nbsp; PERSONALITY DIAGNOSTIC SYSTEM &nbsp; ☢
        </p>

        <h1
          className="font-display font-black leading-none select-none"
          style={{ fontSize: 'clamp(2rem, 7vw, 5rem)' }}
        >
          <GlitchText
            text="WHICH"
            className="block neon-magenta"
            tag="span"
          />
          <span
            className="block text-white"
            style={{
              fontSize: 'clamp(1.5rem, 5.5vw, 4rem)',
              textShadow: '0 0 40px rgba(255,255,255,0.2)',
            }}
          >
            PROBLEMATIC
          </span>
          <span
            className="block"
            style={{
              fontSize: 'clamp(1.5rem, 5.5vw, 4rem)',
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            FAMOUS PERSON
          </span>
          <GlitchText
            text="ARE YOU?"
            className="block neon-cyan"
            tag="span"
            style={{ fontSize: 'clamp(2rem, 7vw, 5rem)' }}
          />
        </h1>
      </div>

      {/* Subtitle */}
      <div
        className="mt-8 text-center animate-slide-up"
        style={{ animationDelay: '0.2s' }}
      >
        <p
          className="font-body text-lg md:text-xl max-w-xl mx-auto leading-relaxed"
          style={{ color: 'rgba(224,224,255,0.65)' }}
        >
          10 questions. No dignity. Instant diagnosis.
          <br />
          <span style={{ color: 'rgba(255,0,255,0.6)', fontSize: '0.9em' }}>
            Your red flags are showing and we are here for it.
          </span>
        </p>
      </div>

      {/* CTA */}
      <div
        className="mt-12 animate-slide-up"
        style={{ animationDelay: '0.35s' }}
      >
        <button
          onClick={onStart}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="neon-btn relative px-10 py-4 rounded-sm text-dark-bg font-display font-black tracking-widest text-base md:text-lg uppercase cursor-pointer"
          style={{
            background: isHovering
              ? 'linear-gradient(135deg, #ff00ff, #cc00cc)'
              : 'linear-gradient(135deg, #ff00ff, #aa00ff)',
            boxShadow: isHovering
              ? '0 0 24px rgba(255,0,255,0.7), 0 0 60px rgba(255,0,255,0.4), 0 8px 32px rgba(0,0,0,0.5)'
              : '0 0 12px rgba(255,0,255,0.4), 0 0 30px rgba(255,0,255,0.2)',
            border: 'none',
            color: '#000',
          }}
        >
          ▶ &nbsp; START THE DAMAGE
        </button>
      </div>

      {/* Stats bar */}
      <div
        className="mt-12 flex flex-wrap gap-6 md:gap-12 justify-center animate-slide-up"
        style={{ animationDelay: '0.45s' }}
      >
        {[
          { label: 'POSSIBLE DIAGNOSES', value: '10' },
          { label: 'QUESTIONS', value: '10' },
          { label: 'DIGNITY REMAINING', value: '0%' },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <p
              className="font-display font-black text-2xl md:text-3xl neon-cyan"
            >
              {value}
            </p>
            <p
              className="font-mono text-xs tracking-widest uppercase mt-0.5"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div
        className="mt-12 text-center max-w-lg animate-slide-up"
        style={{ animationDelay: '0.55s' }}
      >
        <div
          className="inline-block px-5 py-2.5 rounded"
          style={{
            background: 'rgba(255,255,0,0.04)',
            border: '1px solid rgba(255,255,0,0.15)',
          }}
        >
          <p className="font-mono text-xs leading-relaxed" style={{ color: 'rgba(255,255,0,0.5)' }}>
            ⚠ &nbsp; This quiz is satire and for entertainment purposes only. &nbsp; ⚠
            <br />
            <span style={{ opacity: 0.7 }}>
              No factual claims are made about any real person. All descriptions are
              comedic exaggerations of public personas. Results are fictional.
              Please do not sue us.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
