export default function OverviewVisual() {
  return (
    <div className="ov-1010" role="img" aria-label="Song durations grouped by remainder modulo sixty; each group pairs with its complement group">
      <style>{`
        .ov-1010 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1010 .pair { animation: ov1010-p 4s ease-in-out infinite; }
        .ov-1010 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1010-p { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1010 .pair { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <rect x="14" y="26" width="58" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x="43" y="45" textAnchor="middle" fontSize="11" fill="var(--text)">rem 20</text>
        <rect x="200" y="26" width="58" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x="229" y="45" textAnchor="middle" fontSize="11" fill="var(--text)">rem 40</text>
        <path className="pair" d="M 72 40 Q 140 4 208 40" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
        <text x="140" y="82" textAnchor="middle" fontSize="11" fill="var(--text-dim)">20 + 40 = 60: the complement pairs</text>
      </svg>
      <p className="cap">Count songs per remainder. Remainder 0 and 30 pair with themselves; the others pair with 60 minus their remainder.</p>
    </div>
  );
}
