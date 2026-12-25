export default function OverviewVisual() {
  return (
    <div className="ov-985" role="img" aria-label="An array with a running even total; each query changes one value and updates the total by the difference">
      <style>{`
        .ov-985 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-985 .tot { animation: ov985-t 4s steps(3, end) infinite; }
        .ov-985 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov985-t { 0%, 100% { fill: var(--text); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-985 .tot { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 3, 4].map((v, i) => <g key={i}><rect x={14 + i * 46} y="26" width="38" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={33 + i * 46} y="45" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <text className="tot" x="14" y="86" fontSize="13">even sum: 6 → 8 → 4</text>
        <text x="180" y="86" fontSize="11" fill="var(--text-dim)">each query adjusts it</text>
      </svg>
      <p className="cap">Keep the even total; on each update subtract the old value if it was even and add the new value if it is even.</p>
    </div>
  );
}
