export default function OverviewVisual() {
  return (
    <div className="ov-920" role="img" aria-label="A grid of songs against playlist length; cells fill as each new slot adds an unused song or a reused one after the gap">
      <style>{`
        .ov-920 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-920 .cell { animation: ov920-fill 5s ease-in-out infinite; }
        .ov-920 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov920-fill { 0%, 10% { fill: var(--surface2); } 40%, 100% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-920 .cell { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => (
          <rect key={r + '' + c} className="cell" style={{ animationDelay: (c * 0.3 + r * 0.2) + 's' }} x={40 + c * 42} y={14 + r * 28} width="36" height="22" rx="4" stroke="var(--border)" />
        )))}
        <text x="6" y="30" fontSize="10" fill="var(--text-dim)">songs</text>
        <text x="40" y="104" fontSize="10" fill="var(--text-dim)">playlist positions →</text>
      </svg>
      <p className="cap">Each slot either picks a new song or repeats one that has waited long enough. Count the full playlists.</p>
    </div>
  );
}
