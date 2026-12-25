export default function OverviewVisual() {
  return (
    <div className="ov-1062" role="img" aria-label="A string with diagonal matches of equal characters; the longest run of matching diagonals is the repeated substring">
      <style>{`
        .ov-1062 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1062 .diag { animation: ov1062-d 4s ease-in-out infinite; }
        .ov-1062 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1062-d { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1062 .diag { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4].map(c => <rect key={r + '' + c} className={r === c || r + 1 === c ? 'diag' : ''} x={30 + c * 36} y={8 + r * 20} width="30" height="16" rx="3" fill={r === c ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />))}
        <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">diagonal runs = matching repeated pieces</text>
      </svg>
      <p className="cap">Equal letters along a diagonal extend a match; the longest run of consecutive matches gives the answer.</p>
    </div>
  );
}
