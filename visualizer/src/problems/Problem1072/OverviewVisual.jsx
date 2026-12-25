export default function OverviewVisual() {
  return (
    <div className="ov-1072" role="img" aria-label="A grid of rows; flipping columns makes rows equal or complementary to a chosen row, and rows in the same pattern group share a count">
      <style>{`
        .ov-1072 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1072 .flip { animation: ov1072-f 4s ease-in-out infinite; }
        .ov-1072 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1072-f { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1072 .flip { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[[0, 1, 0], [1, 0, 1], [0, 1, 0]].map((row, r) => row.map((b, c) => <rect key={r + '' + c} className={r === 1 ? 'flip' : ''} x={60 + c * 40} y={10 + r * 30} width="32" height="24" rx="4" fill={b ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />))}
        <text x="14" y="30" fontSize="10" fill="var(--text-dim)">rows 1 and 3 match</text>
        <text x="14" y="62" fontSize="10" fill="var(--text-dim)">row 2 is the complement</text>
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">group rows by pattern up to flipping</text>
      </svg>
      <p className="cap">Normalise each row so its first value is zero; rows with the same normalised pattern can be made equal together.</p>
    </div>
  );
}
