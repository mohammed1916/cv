export default function OverviewVisual() {
  return (
    <div className="ov-1009" role="img" aria-label="A binary number with each bit flipped, leading zeros left out of the result">
      <style>{`
        .ov-1009 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1009 .flip { animation: ov1009-f 3.6s ease-in-out infinite; }
        .ov-1009 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1009-f { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        @media (prefers-reduced-motion: reduce) { .ov-1009 .flip { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'101'.split('').map((b, i) => <g key={i}><rect x={14 + i * 40} y="22" width="30" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={29 + i * 40} y="40" textAnchor="middle" fontSize="13" fill="var(--text)">{b}</text></g>)}
        {'010'.split('').map((b, i) => <g key={'f' + i} className="flip"><rect x={14 + i * 40} y="60" width="30" height="26" rx="5" fill="var(--primary)" /><text x={29 + i * 40} y="78" textAnchor="middle" fontSize="13" fill="#fff">{b}</text></g>)}
        <text x="140" y="98" textAnchor="middle" fontSize="11" fill="var(--text-dim)">101 (5) → 010 (2)</text>
      </svg>
      <p className="cap">Flip each bit of the binary form; the mask is the all-ones number with the same bit length.</p>
    </div>
  );
}
