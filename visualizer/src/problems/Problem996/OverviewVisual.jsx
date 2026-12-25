export default function OverviewVisual() {
  return (
    <div className="ov-996" role="img" aria-label="Values paired by sums that are perfect squares; each arrangement must have every neighbouring pair forming a square">
      <style>{`
        .ov-996 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-996 .link { animation: ov996-l 4s ease-in-out infinite; }
        .ov-996 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov996-l { 0%, 100% { stroke-opacity: 0.2; } 50% { stroke-opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-996 .link { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 8, 0, 9].map((v, i) => <g key={i}><circle cx={30 + i * 70} cy="46" r="16" fill="var(--surface2)" stroke="var(--border)" /><text x={30 + i * 70} y="51" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <line className="link" x1="46" y1="46" x2="100" y2="46" stroke="var(--primary)" strokeWidth="3" /><line className="link" x1="116" y1="46" x2="170" y2="46" stroke="var(--primary)" strokeWidth="3" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">1+8=9 ✓, 8+0=8 ✗ (not a square)</text>
      </svg>
      <p className="cap">Build arrangements one value at a time, allowing only neighbours whose sum is a perfect square; skip repeats.</p>
    </div>
  );
}
