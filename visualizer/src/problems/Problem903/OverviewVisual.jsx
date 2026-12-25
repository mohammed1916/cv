export default function OverviewVisual() {
  return (
    <div className="ov-903" role="img" aria-label="A D or I pattern builds a permutation: I means the next value rises, D means it falls, and counts of relative ranks add up">
      <style>{`
        .ov-903 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-903 .step { animation: ov903-step 4s ease-in-out infinite; }
        .ov-903 .s2 { animation-delay: 1s; } .ov-903 .s3 { animation-delay: 2s; }
        .ov-903 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov903-step { 0%, 100% { opacity: 0.25; } 30%, 60% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-903 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="10" y="20" fontSize="12" fill="var(--text)">pattern:  I  D  I</text>
        {[2, 0, 3, 1].map((v, i) => (
          <g key={i} className={'step' + (i === 1 ? ' s2' : i === 2 ? ' s3' : '')}>
            <rect x={14 + i * 64} y="50" width="50" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x={39 + i * 64} y="72" textAnchor="middle" fontSize="13" fill="var(--text)">{v}</text>
          </g>
        ))}
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">count the ways to place each next value's rank</text>
      </svg>
      <p className="cap">Extend one D or I at a time, tracking how many permutations end with each relative rank.</p>
    </div>
  );
}
