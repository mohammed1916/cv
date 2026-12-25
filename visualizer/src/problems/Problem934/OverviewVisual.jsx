export default function OverviewVisual() {
  return (
    <div className="ov-934" role="img" aria-label="Two islands on a grid; one floods outward layer by layer until its edge touches the other island">
      <style>{`
        .ov-934 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-934 .wave { animation: ov934-w 4s ease-in-out infinite; }
        .ov-934 .w2 { animation-delay: 1s; } .ov-934 .w3 { animation-delay: 2s; }
        .ov-934 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov934-w { 0%, 100% { opacity: 0.25; } 40%, 80% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-934 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={14 + i * 32} y="30" width="26" height="26" rx="3" fill="var(--surface2)" stroke="var(--border)" />)}
        <rect className="wave" x="46" y="30" width="26" height="26" rx="3" fill="var(--primary)" />
        <rect className="wave w2" x="78" y="30" width="26" height="26" rx="3" fill="var(--primary)" />
        <rect className="wave w3" x="110" y="30" width="26" height="26" rx="3" fill="var(--primary)" />
        <rect x="206" y="30" width="26" height="26" rx="3" fill="#b45309" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">flood one island, then grow layer by layer to the other</text>
      </svg>
      <p className="cap">Find one island with a search, then expand outward one layer at a time until the other island is reached.</p>
    </div>
  );
}
