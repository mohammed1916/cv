export default function OverviewVisual() {
  return (
    <div className="ov-1014" role="img" aria-label="Spots in a row each score their value; a running best of the earlier spot's score minus distance updates as the scan moves on">
      <style>{`
        .ov-1014 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1014 .best { animation: ov1014-b 4s ease-in-out infinite; }
        .ov-1014 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1014-b { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1014 .best { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[8, 1, 5, 2].map((v, i) => <g key={i}><rect x={14 + i * 64} y="30" width="46" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={37 + i * 64} y="49" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <text className="best" x="140" y="88" textAnchor="middle" fontSize="12" fill="var(--primary)">best so far updates each step</text>
      </svg>
      <p className="cap">Keep the best earlier value plus its index term; each new spot pairs with that best and updates it.</p>
    </div>
  );
}
