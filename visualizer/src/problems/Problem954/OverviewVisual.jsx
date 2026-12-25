export default function OverviewVisual() {
  return (
    <div className="ov-954" role="img" aria-label="Values sorted by size; each value is paired with its double by consuming counts, smallest first">
      <style>{`
        .ov-954 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-954 .pair { animation: ov954-p 4s ease-in-out infinite; }
        .ov-954 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov954-p { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-954 .pair { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 2, 4, 8, 4].map((v, i) => <g key={i}><rect x={14 + i * 42} y="30" width="34" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={31 + i * 42} y="48" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <path className="pair" d="M 31 26 Q 80 4 115 26" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each small value must pair with its double</text>
      </svg>
      <p className="cap">Handle the smallest absolute value first; take it and its double from the counts, and fail if the double is missing.</p>
    </div>
  );
}
