export default function OverviewVisual() {
  return (
    <div className="ov-940" role="img" aria-label="Letters are read one at a time; each new letter doubles the count of distinct subsequences and removes the double-counted ones">
      <style>{`
        .ov-940 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-940 .add { animation: ov940-add 4s ease-in-out infinite; }
        .ov-940 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov940-add { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-940 .add { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'abca'.split('').map((c, i) => <g key={i}><rect x={14 + i * 44} y="14" width="36" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={32 + i * 44} y="33" textAnchor="middle" fontSize="13" fill="var(--text)">{c}</text></g>)}
        <text className="add" x="14" y="72" fontSize="12" fill="var(--primary)">total = 2 × total − last(c)</text>
        <text x="14" y="98" fontSize="11" fill="var(--text-dim)">subtract the repeat from the letter's previous occurrence</text>
      </svg>
      <p className="cap">Track the distinct-subsequence total, doubling it per letter and subtracting the duplicates the letter last created.</p>
    </div>
  );
}
