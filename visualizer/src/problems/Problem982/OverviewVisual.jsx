export default function OverviewVisual() {
  return (
    <div className="ov-982" role="img" aria-label="Pairwise AND results counted in a table, then each value is matched with a pair whose AND is zero">
      <style>{`
        .ov-982 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-982 .hit { animation: ov982-h 4s ease-in-out infinite; }
        .ov-982 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov982-h { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-982 .hit { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['01', '10', '11', '00'].map((b, i) => <text key={b} x={24 + i * 60} y="30" textAnchor="middle" fontSize="13" fill="var(--text)">{b}</text>)}
        <text className="hit" x="140" y="64" textAnchor="middle" fontSize="12" fill="var(--primary)">01 AND 10 = 00 ✓</text>
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">count pair ANDs first, then match each value</text>
      </svg>
      <p className="cap">Precompute how many pairs give each AND result; a triple is valid when its last value ANDs with a pair to zero.</p>
    </div>
  );
}
