export default function OverviewVisual() {
  return (
    <div className="ov-970" role="img" aria-label="A grid of powers of x against powers of y; cells whose sum is within the bound are marked">
      <style>{`
        .ov-970 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-970 .ok { animation: ov970-ok 4s ease-in-out infinite; }
        .ov-970 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov970-ok { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-970 .ok { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[1, 2, 4, 8].map((p, c) => <text key={'c' + c} x={70 + c * 40} y="14" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{p}</text>)}
        {[1, 3, 9].map((p, r) => <text key={'r' + r} x="30" y={38 + r * 26} fontSize="10" fill="var(--text-dim)">{p}</text>)}
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => <rect key={r + '' + c} className={(r + c) % 2 ? 'ok' : ''} x={54 + c * 40} y={24 + r * 26} width="34" height="20" rx="4" fill={(r + c) % 2 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />))}
        <text x="120" y="112" textAnchor="middle" fontSize="11" fill="var(--text-dim)">cells with sum ≤ bound are counted</text>
      </svg>
      <p className="cap">Lay out powers of x and of y, sum each pair, and count distinct sums within the bound.</p>
    </div>
  );
}
