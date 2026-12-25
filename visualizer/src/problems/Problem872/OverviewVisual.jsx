export default function OverviewVisual() {
  return (
    <div className="ov-872" role="img" aria-label="Two trees: their leaf values are read left to right into two lists that are compared position by position">
      <style>{`
        .ov-872 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-872 .leaf { animation: ov872-read 4.8s ease-in-out infinite; }
        .ov-872 .l2 { animation-delay: 0.8s; } .ov-872 .l3 { animation-delay: 1.6s; }
        .ov-872 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov872-read { 0%, 100% { fill: var(--surface2); } 25%, 60% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-872 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="10" y="18" fontSize="11" fill="var(--text-dim)">tree A leaves</text>
        <text x="10" y="92" fontSize="11" fill="var(--text-dim)">tree B leaves</text>
        {[0, 1, 2].map(i => <rect key={'a' + i} className={'leaf' + (i ? ' l' + (i + 1) : '')} x={20 + i * 50} y="26" width="40" height="26" rx="5" stroke="var(--border)" />)}
        {[0, 1, 2].map(i => <rect key={'b' + i} className={'leaf' + (i ? ' l' + (i + 1) : '')} x={20 + i * 50} y="70" width="40" height="26" rx="5" stroke="var(--border)" />)}
        <text x="240" y="44" fontSize="16" fill="var(--text-dim)">=?</text>
      </svg>
      <p className="cap">Collect leaves left to right in each tree, then compare the two sequences.</p>
    </div>
  );
}
