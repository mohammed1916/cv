export default function OverviewVisual() {
  return (
    <div className="ov-1053" role="img" aria-label="A digit string scanned from the right to find the first digit that can swap with a smaller one to its right">
      <style>{`
        .ov-1053 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1053 .scan { animation: ov1053-s 4.5s steps(4, end) infinite; }
        .ov-1053 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1053-s { 0% { transform: translateX(0); } 100% { transform: translateX(-120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1053 .scan { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 9, 3, 4, 7].map((d, i) => <g key={i}><rect x={14 + i * 46} y="30" width="36" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={32 + i * 46} y="49" textAnchor="middle" fontSize="13" fill="var(--text)">{d}</text></g>)}
        <rect className="scan" x="180" y="24" width="36" height="40" rx="6" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">swap the largest digit below the pivot with the pivot</text>
      </svg>
      <p className="cap">Find the rightmost digit that is larger than one after it, then swap it with the largest smaller digit to its right.</p>
    </div>
  );
}
