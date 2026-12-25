export default function OverviewVisual() {
  return (
    <div className="ov-1003" role="img" aria-label="Letters pushed onto a stack; whenever the top three spell abc they vanish, and the word is valid if the stack empties">
      <style>{`
        .ov-1003 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1003 .pop { animation: ov1003-p 4s ease-in-out infinite; }
        .ov-1003 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1003-p { 0%, 50% { opacity: 1; } 60%, 100% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) { .ov-1003 .pop { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['a', 'b', 'c'].map((c, i) => <g key={i} className="pop"><rect x={40 + i * 40} y="40" width="32" height="28" rx="5" fill="var(--primary)" /><text x={56 + i * 40} y="59" textAnchor="middle" fontSize="13" fill="#fff">{c}</text></g>)}
        <text x="14" y="32" fontSize="11" fill="var(--text-dim)">word: a b c a b c</text>
        <text x="140" y="96" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the stack holds abc; it is removed as soon as it forms</text>
      </svg>
      <p className="cap">Push each letter; when the top three form abc, pop them. Valid words reduce to nothing.</p>
    </div>
  );
}
