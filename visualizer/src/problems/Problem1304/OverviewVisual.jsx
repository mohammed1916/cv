export default function OverviewVisual() {
  return (
    <div className="ov1304" role="img" aria-label="Distinct integers are chosen, a positive and negative mix, so that the total is zero">
      <style>{`
        .ov1304 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1304 .pos { fill: var(--primary); }
        .ov1304 .neg { fill: var(--text-dim); }
        .ov1304 .bal { stroke: var(--border); stroke-width: 2; animation: ov1304-tilt 4s ease-in-out infinite; transform-origin: 160px 80px; }
        .ov1304 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1304 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1304-tilt { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
        @media (prefers-reduced-motion: reduce) { .ov1304 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line className="bal" x1="60" y1="60" x2="260" y2="60" />
        <rect className="pos" x="60" y="70" width="46" height="24" rx="4" /><text x="83" y="82">+3</text>
        <rect className="neg" x="120" y="70" width="46" height="24" rx="4" /><text x="143" y="82">-1</text>
        <rect className="neg" x="180" y="70" width="46" height="24" rx="4" /><text x="203" y="82">-2</text>
        <text className="cap" x="20" y="120">Pick distinct values whose total balances at zero.</text>
      </svg>
    </div>
  )
}
