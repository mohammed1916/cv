export default function OverviewVisual() {
  return (
    <div className="ov1469" role="img" aria-label="A tree where a lonely node is the only child of its parent; those nodes are collected">
      <style>{`
        .ov1469 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1469 line { stroke: var(--border); stroke-width: 2; }
        .ov1469 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1469 .lonely circle { fill: var(--primary); animation: ov1469-pulse 3.5s ease-in-out infinite; }
        .ov1469 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1469 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1469-pulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1469 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="20" x2="100" y2="60" /><line x1="160" y1="20" x2="230" y2="60" /><line x1="100" y1="60" x2="60" y2="104" /><line x1="230" y1="60" x2="270" y2="104" />
        <circle cx="160" cy="20" r="12" /><text x="160" y="20">1</text>
        <circle cx="100" cy="60" r="12" /><text x="100" y="60">2</text>
        <circle cx="230" cy="60" r="12" /><text x="230" y="60">3</text>
        <g className="lonely"><circle cx="60" cy="104" r="12" /><text x="60" y="104">4</text><circle cx="270" cy="104" r="12" /><text x="270" y="104">5</text></g>
        <text className="cap" x="14" y="124">Collect values of nodes that are the only child of their parent.</text>
      </svg>
    </div>
  )
}
