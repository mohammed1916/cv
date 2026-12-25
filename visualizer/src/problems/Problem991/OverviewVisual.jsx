export default function OverviewVisual() {
  return (
    <div className="ov-991" role="img" aria-label="Working backwards from the target: halve when even, add one when odd, until the start is reached">
      <style>{`
        .ov-991 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-991 .step { animation: ov991-s 4.5s ease-in-out infinite; }
        .ov-991 .s2 { animation-delay: 1.1s; } .ov-991 .s3 { animation-delay: 2.2s; }
        .ov-991 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov991-s { 0%, 100% { opacity: 0.3; } 30%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-991 .step { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[['target 10', 0], ['÷2 → 5', 1], ['+1 → 6', 2], ['÷2 → 3', 3]].map(([t, i]) => <g key={i} className={'step' + (i ? ' s' + (i + 1) : '')}><rect x={12 + i * 66} y="34" width="58" height="26" rx="6" fill="var(--surface2)" stroke="var(--border)" /><text x={41 + i * 66} y="51" textAnchor="middle" fontSize="10" fill="var(--text)">{t}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">reverse: even → halve, odd → add one</text>
      </svg>
      <p className="cap">Run backwards from the target: halve when even, add one when odd, until reaching the start value.</p>
    </div>
  );
}
