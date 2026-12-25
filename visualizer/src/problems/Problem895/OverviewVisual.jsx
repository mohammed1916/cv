export default function OverviewVisual() {
  return (
    <div className="ov-895" role="img" aria-label="Frequency stacks: each value pushes onto the stack for its new count, and pop takes from the highest count first">
      <style>{`
        .ov-895 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-895 .top { animation: ov895-pop 4s ease-in-out infinite; }
        .ov-895 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov895-pop { 0%, 40% { transform: translateY(0); opacity: 1; } 60%, 100% { transform: translateY(-16px); opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) { .ov-895 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 3].map((f, c) => (
          <g key={f}>
            <text x={40 + c * 80} y="16" textAnchor="middle" fontSize="10" fill="var(--text-dim)">count {f}</text>
            {Array.from({ length: 3 - c }).map((_, r) => (
              <rect key={r} className={c === 2 && r === 0 ? 'top' : ''} x={20 + c * 80} y={92 - r * 22} width="40" height="18" rx="4" fill="var(--surface2)" stroke="var(--border)" />
            ))}
          </g>
        ))}
        <text x="180" y="110" fontSize="10" fill="var(--primary)">pop from highest count</text>
      </svg>
      <p className="cap">Keep one stack per frequency. Pop from the highest-frequency stack so ties return the latest value.</p>
    </div>
  );
}
