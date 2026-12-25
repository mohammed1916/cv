export default function OverviewVisual() {
  return (
    <div className="ov-1047" role="img" aria-label="Letters pushed onto a stack; an incoming letter that matches the top cancels it, otherwise it is pushed">
      <style>{`
        .ov-1047 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1047 .cancel { animation: ov1047-c 4s ease-in-out infinite; }
        .ov-1047 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1047-c { 0%, 40% { opacity: 1; } 55%, 100% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) { .ov-1047 .cancel { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['a', 'b', 'b'].map((c, i) => <g key={i} className={i === 2 ? 'cancel' : ''}><rect x={40 + i * 40} y="40" width="32" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={56 + i * 40} y="59" textAnchor="middle" fontSize="13" fill="var(--text)">{c}</text></g>)}
        <text x="14" y="30" fontSize="11" fill="var(--text-dim)">stack (top right)</text>
        <text x="140" y="98" textAnchor="middle" fontSize="11" fill="var(--text-dim)">incoming b matches top b: both removed</text>
      </svg>
      <p className="cap">Scan the string once; each letter either cancels the top of the stack or is pushed on top.</p>
    </div>
  );
}
