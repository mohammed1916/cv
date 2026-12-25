export default function OverviewVisual() {
  return (
    <div className="ov1401" role="img" aria-label="A circle and an axis-aligned rectangle; the nearest point of the rectangle to the centre is compared with the radius">
      <style>{`
        .ov1401 svg { width: 100%; max-width: 360px; height: auto; display: block; margin: 0 auto; }
        .ov1401 .rect { fill: var(--surface2); stroke: var(--border); }
        .ov1401 .circ { fill: none; stroke: var(--primary); stroke-width: 2.5; }
        .ov1401 .near { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 4 3; animation: ov1401-near 4s ease-in-out infinite; }
        .ov1401 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1401-near { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1401 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="rect" x="170" y="40" width="110" height="70" rx="3" />
        <circle className="circ" cx="90" cy="70" r="50" />
        <circle cx="90" cy="70" r="2.5" fill="var(--text)" />
        <line className="near" x1="90" y1="70" x2="170" y2="70" />
        <text className="cap" x="14" y="140">Does the closest point of the box lie within the radius?</text>
      </svg>
    </div>
  )
}
