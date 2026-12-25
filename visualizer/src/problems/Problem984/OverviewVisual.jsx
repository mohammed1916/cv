export default function OverviewVisual() {
  return (
    <div className="ov-984" role="img" aria-label="Three letter counts become a string: at each step add the most plentiful letter unless it would make three in a row">
      <style>{`
        .ov-984 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-984 .add { animation: ov984-a 4s steps(4, end) infinite; }
        .ov-984 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov984-a { 0% { opacity: 0.2; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-984 .add { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['a', 'a', 'b', 'a', 'a', 'b', 'c'].map((c, i) => <g key={i} className="add" style={{ animationDelay: i * 0.1 + 's' }}><rect x={14 + i * 36} y="30" width="30" height="30" rx="5" fill={c === 'a' ? 'var(--primary)' : c === 'b' ? '#b45309' : '#0f766e'} /><text x={29 + i * 36} y="50" textAnchor="middle" fontSize="13" fill="#fff">{c}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">never three of the same letter in a row</text>
      </svg>
      <p className="cap">Greedy: always add the letter with the most remaining count that does not create a triple.</p>
    </div>
  );
}
