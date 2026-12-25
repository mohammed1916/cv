export default function OverviewVisual() {
  return (
    <div className="ov1300" role="img" aria-label="A cap value slides; each entry is capped at it and the total is compared to a target">
      <style>{`
        .ov1300 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1300 .bar { fill: var(--surface2); stroke: var(--border); }
        .ov1300 .fill { fill: var(--primary); opacity: .6; }
        .ov1300 .cap-line { stroke: var(--primary); stroke-width: 2; stroke-dasharray: 4 3; animation: ov1300-cap 5s ease-in-out infinite; }
        .ov1300 text { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1300-cap { 0%,100% { transform: translateX(0); } 50% { transform: translateX(80px); } }
        @media (prefers-reduced-motion: reduce) { .ov1300 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="bar" x="20" y="20" width="280" height="14" rx="3" />
        <rect className="fill" x="20" y="20" width="200" height="14" rx="3" />
        <rect className="bar" x="20" y="44" width="280" height="14" rx="3" />
        <rect className="fill" x="20" y="44" width="110" height="14" rx="3" />
        <rect className="bar" x="20" y="68" width="280" height="14" rx="3" />
        <rect className="fill" x="20" y="68" width="60" height="14" rx="3" />
        <line className="cap-line" x1="120" y1="12" x2="120" y2="90" />
        <text x="20" y="120">Slide the cap so the capped total lands as close to the target as possible.</text>
      </svg>
    </div>
  )
}
