export default function OverviewVisual() {
  return (
    <div className="ov-1021" role="img" aria-label="A parentheses string with a depth counter: the outermost pair of each balanced block is dropped and the inner brackets kept">
      <style>{`
        .ov-1021 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1021 .outer { animation: ov1021-o 4s ease-in-out infinite; }
        .ov-1021 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1021-o { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1021 .outer { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['(', '(', ')', ')', '(', ')'].map((b, i) => <text key={i} className={i === 0 || i === 3 || i === 4 || i === 5 ? 'outer' : ''} x={20 + i * 40} y="46" fontSize="22" fill={i === 1 || i === 2 ? 'var(--text)' : 'var(--primary)'}>{b}</text>)}
        <text x="20" y="20" fontSize="11" fill="var(--text-dim)">depth:</text>
        {[1, 2, 1, 0, 1, 0].map((d, i) => <text key={i} x={20 + i * 40} y="72" fontSize="11" fill="var(--text-dim)">{d}</text>)}
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">drop the bracket that opens or closes at depth 0 or 1</text>
      </svg>
      <p className="cap">Keep a depth counter; a bracket that opens or closes at depth zero is an outer bracket and is removed.</p>
    </div>
  );
}
