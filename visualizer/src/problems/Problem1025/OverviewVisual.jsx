export default function OverviewVisual() {
  return (
    <div className="ov-1025" role="img" aria-label="Numbers 1 to 8 labelled win or lose; a move removes a proper divisor, and a number whose moves all reach a win is a loss">
      <style>{`
        .ov-1025 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1025 .lab { animation: ov1025-l 4s ease-in-out infinite; }
        .ov-1025 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1025-l { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1025 .lab { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => <g key={n} className="lab" style={{ animationDelay: i * 0.1 + 's' }}><rect x={14 + i * 32} y="30" width="26" height="26" rx="5" fill={n % 2 ? '#b45309' : 'var(--primary)'} /><text x={27 + i * 32} y="48" textAnchor="middle" fontSize="11" fill="#fff">{n}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">blue = winning, amber = losing (example labels)</text>
      </svg>
      <p className="cap">Label from the smallest up: a number is winning when some divisor move reaches a losing number.</p>
    </div>
  );
}
