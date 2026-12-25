export default function OverviewVisual() {
  return (
    <div className="ov-1001" role="img" aria-label="Lamps on a grid light their row, column and diagonals; queries check lit lines in constant time while switching off the neighbours">
      <style>{`
        .ov-1001 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1001 .lit { animation: ov1001-l 4s ease-in-out infinite; }
        .ov-1001 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1001-l { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1001 .lit { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => <rect key={r + '' + c} className={r === c ? 'lit' : ''} x={20 + c * 42} y={10 + r * 26} width="36" height="22" rx="4" fill={r === c ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />))}
        <text x="120" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">lit diagonal: r − c = 0</text>
      </svg>
      <p className="cap">Keep counts per row, column and both diagonals. A query checks four counts; lamp removal updates them.</p>
    </div>
  );
}
