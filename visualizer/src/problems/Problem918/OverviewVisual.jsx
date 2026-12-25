export default function OverviewVisual() {
  return (
    <div className="ov-918" role="img" aria-label="A ring of values with a highlighted arc; the best answer is either the best arc or the total minus the worst arc">
      <style>{`
        .ov-918 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-918 .arc { animation: ov918-arc 5s linear infinite; transform-origin: 110px 60px; }
        .ov-918 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov918-arc { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .ov-918 .arc { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        <circle cx="110" cy="60" r="44" fill="none" stroke="var(--border)" strokeWidth="10" />
        <circle className="arc" cx="110" cy="60" r="44" fill="none" stroke="var(--primary)" strokeWidth="10" strokeDasharray="110 180" />
        <text x="110" y="64" textAnchor="middle" fontSize="11" fill="var(--text-dim)">ring</text>
        <text x="180" y="50" fontSize="11" fill="var(--text)">best arc</text>
        <text x="180" y="70" fontSize="11" fill="var(--text)">total − worst arc</text>
      </svg>
      <p className="cap">A wrapping run is either a normal run or the complement of a run with the smallest sum.</p>
    </div>
  );
}
