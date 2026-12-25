export default function OverviewVisual() {
  return (
    <div className="ov-926" role="img" aria-label="A binary string with a split line sweeping across; the cost of flipping makes the zeros and ones line up">
      <style>{`
        .ov-926 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-926 .split { animation: ov926-split 5s ease-in-out infinite; }
        .ov-926 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov926-split { 0% { transform: translateX(0); } 100% { transform: translateX(180px); } }
        @media (prefers-reduced-motion: reduce) { .ov-926 .split { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'1100100'.split('').map((b, i) => (
          <g key={i}>
            <rect x={14 + i * 36} y="30" width="28" height="28" rx="5" fill={b === '1' ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
            <text x={28 + i * 36} y="49" textAnchor="middle" fontSize="12" fill={b === '1' ? '#fff' : 'var(--text)'}>{b}</text>
          </g>
        ))}
        <line className="split" x1="20" y1="20" x2="20" y2="66" stroke="#b45309" strokeWidth="3" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">left of the line: make zeros; right: make ones</text>
      </svg>
      <p className="cap">Sweep the split point and keep two running costs: flips to clear ones on the left, and flips to fill zeros on the right.</p>
    </div>
  );
}
