export default function ProgressBar({ current, total }) {
  const percent = Math.round(((current) / total) * 100);
  const labels = [
    'INITIALIZING', 'SCANNING', 'PROFILING', 'ANALYZING',
    'CROSS-REFERENCING', 'DIAGNOSING', 'EVALUATING', 'PROCESSING',
    'CALCULATING', 'COMPILING',
  ];
  const label = labels[current] ?? 'FINALIZING';

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-center">
        <span
          className="font-mono text-xs tracking-widest uppercase"
          style={{ color: 'rgba(0, 255, 255, 0.7)' }}
        >
          {label}
        </span>
        <span className="font-mono text-xs" style={{ color: 'rgba(255, 0, 255, 0.8)' }}>
          {current + 1} / {total}
        </span>
      </div>

      {/* Track */}
      <div
        className="relative w-full h-[3px] rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.08)' }}
      >
        {/* Fill */}
        <div
          className="h-full rounded-full progress-fill"
          style={{ width: `${percent}%` }}
        />
        {/* Shimmer */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 2s linear infinite',
          }}
        />
      </div>

      {/* Dot indicators */}
      <div className="flex gap-1.5 justify-center">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i <= current ? '16px' : '6px',
              height: '4px',
              background:
                i < current
                  ? 'linear-gradient(90deg, #ff00ff, #00ffff)'
                  : i === current
                  ? '#00ffff'
                  : 'rgba(255,255,255,0.15)',
              boxShadow:
                i <= current ? '0 0 6px rgba(0,255,255,0.5)' : 'none',
            }}
          />
        ))}
      </div>
    </div>
  );
}
