export default function OverviewVisual() {
  return (
    <div className="ov-861" role="img" aria-label="A binary grid: first flip rows so the left column is all ones, then flip columns that add value">
      <style>{`
        .ov-861 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-861 .flip { animation: ov861-flip 4s ease-in-out infinite; transform-origin: center; }
        .ov-861 .f2 { animation-delay: 2s; }
        .ov-861 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov861-flip { 0%, 35% { opacity: 1; } 45%, 90% { opacity: 0.15; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-861 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => (
          <g key={r + '-' + c}>
            <rect x={20 + c * 48} y={14 + r * 32} width="40" height="26" rx="4" fill={c === 0 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
            <text x={40 + c * 48} y={32 + r * 32} textAnchor="middle" fontSize="13" fill={c === 0 ? '#fff' : 'var(--text)'}>{(r + c) % 2}</text>
          </g>
        )))}
        <rect className="flip" x="14" y="46" width="216" height="26" rx="6" fill="none" stroke="var(--primary)" strokeDasharray="4 3" />
        <rect className="flip f2" x="62" y="14" width="40" height="92" rx="6" fill="none" stroke="#b45309" strokeDasharray="4 3" />
      </svg>
      <p className="cap">Step 1: flip rows so the leading column is 1. Step 2: flip columns that add more ones.</p>
    </div>
  );
}
