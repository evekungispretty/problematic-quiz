import { useState, useEffect, useRef } from 'react';
import GlitchText from './GlitchText';

export default function ResultCard({ result, onRetake }) {
  const [threatWidth, setThreatWidth] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setIsVisible(true), 50);
    const t2 = setTimeout(() => setThreatWidth(result.threatLevel), 600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [result]);

  function getThreatColor(level) {
    if (level >= 95) return '#ff0033';
    if (level >= 85) return '#ff4400';
    if (level >= 70) return '#ff8800';
    if (level >= 55) return '#ffcc00';
    return '#39ff14';
  }

  function getThreatLabel(level) {
    if (level >= 95) return 'CRITICAL — DO NOT APPROACH';
    if (level >= 85) return 'SEVERE — CONTACT PRESS';
    if (level >= 70) return 'HIGH — MONITOR CLOSELY';
    if (level >= 55) return 'ELEVATED — PROCEED WITH CAUTION';
    return 'MODERATE — STILL CHAOTIC';
  }

  async function handleShare() {
    const text = `I just took the "Which Problematic Famous Person Are You?" quiz and got:\n\n${result.emoji} ${result.name}\nArchetype: ${result.archetype}\n\nPR Containment Rating: ${result.threatLevel}/100\n\n⚠️ Satire only. For entertainment purposes.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  }

  const threatColor = getThreatColor(result.threatLevel);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 py-12 md:py-16">
      <div
        ref={cardRef}
        className="w-full max-w-2xl space-y-6 transition-all duration-700"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.96)',
        }}
      >

        {/* Header badge */}
        <div className="text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              background: 'rgba(255,0,255,0.07)',
              border: '1px solid rgba(255,0,255,0.2)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#ff00ff' }} />
            <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(255,0,255,0.7)' }}>
              DIAGNOSIS COMPLETE
            </span>
          </div>
        </div>

        {/* Main result card */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(10,10,24,0.92)',
            border: `1px solid ${result.borderColor}`,
            boxShadow: `0 0 30px ${result.glowColor}, 0 0 80px ${result.glowColor.replace('0.4', '0.15')}, 0 30px 80px rgba(0,0,0,0.7)`,
          }}
        >
          {/* Top accent bar */}
          <div
            className="absolute top-0 left-0 right-0 h-[3px]"
            style={{
              background: `linear-gradient(90deg, transparent, ${result.accentColor}, transparent)`,
              boxShadow: `0 0 20px ${result.accentColor}`,
            }}
          />

          {/* Card header */}
          <div
            className="px-6 md:px-8 pt-8 pb-6"
            style={{
              background: `linear-gradient(135deg, rgba(10,10,24,0) 0%, ${result.glowColor.replace('0.4', '0.06')} 100%)`,
            }}
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1">
                <p
                  className="font-mono text-xs tracking-[0.3em] uppercase mb-3"
                  style={{ color: result.accentColor, opacity: 0.8 }}
                >
                  YOU ARE
                </p>
                <GlitchText
                  text={result.name}
                  tag="h2"
                  className="font-display font-black text-white"
                  style={{
                    fontSize: 'clamp(1.8rem, 6vw, 3rem)',
                    lineHeight: 1.1,
                    textShadow: `0 0 30px ${result.glowColor.replace('0.4', '0.5')}`,
                    letterSpacing: '-0.02em',
                  }}
                />
                <div className="mt-3 flex items-center gap-2">
                  <div
                    className="h-px flex-1 max-w-[40px]"
                    style={{ background: result.accentColor, opacity: 0.5 }}
                  />
                  <p
                    className="font-mono text-sm font-medium tracking-wider uppercase"
                    style={{ color: result.accentColor }}
                  >
                    {result.archetype}
                  </p>
                </div>
              </div>
              <div
                className="text-6xl md:text-7xl leading-none select-none animate-float"
                style={{ filter: `drop-shadow(0 0 20px ${result.accentColor})` }}
              >
                {result.emoji}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div
            className="h-px mx-6 md:mx-8"
            style={{ background: `linear-gradient(90deg, transparent, ${result.borderColor}, transparent)` }}
          />

          {/* Description */}
          <div className="px-6 md:px-8 py-6">
            <p
              className="font-body text-base md:text-lg leading-relaxed"
              style={{ color: 'rgba(224,224,255,0.75)' }}
            >
              {result.description}
            </p>
          </div>

          {/* Divider */}
          <div
            className="h-px mx-6 md:mx-8"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          />

          {/* Threat meter */}
          <div className="px-6 md:px-8 py-5">
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>
                PR CONTAINMENT RATING
              </span>
              <span
                className="font-display font-black text-lg"
                style={{ color: threatColor, textShadow: `0 0 12px ${threatColor}` }}
              >
                {result.threatLevel}<span className="text-xs font-mono ml-0.5 opacity-60">/100</span>
              </span>
            </div>

            {/* Bar */}
            <div
              className="relative h-3 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${threatWidth}%`,
                  background: `linear-gradient(90deg, #39ff14, ${threatColor})`,
                  boxShadow: `0 0 12px ${threatColor}80`,
                }}
              />
              {/* Stripes on high threat */}
              {result.threatLevel >= 85 && (
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(0,0,0,0.15) 4px, rgba(0,0,0,0.15) 8px)',
                  }}
                />
              )}
            </div>

            <p
              className="font-mono text-xs mt-2 tracking-wider"
              style={{ color: `${threatColor}99` }}
            >
              STATUS: {getThreatLabel(result.threatLevel)}
            </p>
          </div>

          {/* Divider */}
          <div className="h-px mx-6 md:mx-8" style={{ background: 'rgba(255,255,255,0.06)' }} />

          {/* Red flags */}
          <div className="px-6 md:px-8 py-6">
            <h3
              className="font-mono text-xs tracking-[0.25em] uppercase mb-4"
              style={{ color: '#ff4444' }}
            >
              ⚑ &nbsp; YOUR RED FLAGS
            </h3>
            <ul className="space-y-2.5">
              {result.redFlags.map((flag, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 font-body text-sm"
                  style={{ color: 'rgba(224,224,255,0.72)' }}
                >
                  <span
                    className="shrink-0 mt-0.5 font-mono text-xs font-bold"
                    style={{ color: '#ff4444' }}
                  >
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  {flag}
                </li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div className="h-px mx-6 md:mx-8" style={{ background: 'rgba(255,255,255,0.06)' }} />

          {/* PR Strategy + Survival Skill */}
          <div className="px-6 md:px-8 py-6 grid md:grid-cols-2 gap-5">
            <div
              className="rounded-xl p-4"
              style={{
                background: 'rgba(255,0,255,0.05)',
                border: '1px solid rgba(255,0,255,0.15)',
              }}
            >
              <p
                className="font-mono text-xs tracking-widest uppercase mb-2"
                style={{ color: 'rgba(255,0,255,0.6)' }}
              >
                ✦ PR STRATEGY
              </p>
              <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(224,224,255,0.75)' }}>
                {result.prStrategy}
              </p>
            </div>
            <div
              className="rounded-xl p-4"
              style={{
                background: 'rgba(0,255,255,0.04)',
                border: '1px solid rgba(0,255,255,0.15)',
              }}
            >
              <p
                className="font-mono text-xs tracking-widest uppercase mb-2"
                style={{ color: 'rgba(0,255,255,0.6)' }}
              >
                ⚡ SURVIVAL SKILL
              </p>
              <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(224,224,255,0.75)' }}>
                {result.survivalSkill}
              </p>
            </div>
          </div>

          {/* Bottom stat */}
          <div
            className="mx-6 md:mx-8 mb-6 rounded-lg px-4 py-3 text-center"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <span
              className="font-mono text-xs tracking-[0.2em] uppercase"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              {result.threatStat}
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleShare}
            className="flex-1 neon-btn py-4 px-6 rounded-xl font-display font-bold text-sm tracking-widest uppercase transition-all duration-200"
            style={{
              background: copied
                ? 'rgba(57,255,20,0.15)'
                : 'rgba(255,0,255,0.1)',
              border: copied
                ? '1px solid rgba(57,255,20,0.5)'
                : '1px solid rgba(255,0,255,0.35)',
              color: copied ? '#39ff14' : '#ff00ff',
              boxShadow: copied
                ? '0 0 12px rgba(57,255,20,0.3)'
                : '0 0 12px rgba(255,0,255,0.15)',
            }}
          >
            {copied ? '✓ COPIED TO CLIPBOARD' : '◈ SHARE RESULT'}
          </button>

          <button
            onClick={onRetake}
            className="flex-1 neon-btn py-4 px-6 rounded-xl font-display font-bold text-sm tracking-widest uppercase"
            style={{
              background: 'rgba(0,255,255,0.08)',
              border: '1px solid rgba(0,255,255,0.3)',
              color: '#00ffff',
              boxShadow: '0 0 12px rgba(0,255,255,0.15)',
            }}
          >
            ↺ &nbsp; RETAKE QUIZ
          </button>
        </div>

        {/* Disclaimer */}
        <div className="text-center">
          <p
            className="font-mono text-xs leading-relaxed"
            style={{ color: 'rgba(255,255,0,0.3)' }}
          >
            ⚠ &nbsp; This quiz is satire and for entertainment purposes only.
            All descriptions are comedic exaggerations of public personas.
            No factual claims are made. Results are fictional.
          </p>
        </div>
      </div>
    </div>
  );
}
