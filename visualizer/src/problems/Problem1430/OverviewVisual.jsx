export default function OverviewVisual() {
  return (
    <div className="ov1430" role="img" aria-label="An array of values is walked down from the root of a tree; the walk must end on a leaf with the matching values">
      <style>{`
        .ov1430 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1430 line { stroke: var(--border); stroke-width: 2; }
        .ov1430 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1430 .path circle { fill: var(--primary); animation: ov1430-walk 4s steps(1) infinite; }
        .ov1430 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1430 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1430-walk { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1430 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="20" x2="100" y2="60" /><line x1="160" y1="20" x2="220" y2="60" /><line x1="100" y1="60" x2="70" y2="104" /><line x1="100" y1="60" x2="130" y2="104" />
        <g className="path"><circle cx="160" cy="20" r="12" /><text x="160" y="20">0</text><circle cx="100" cy="60" r="12" /><text x="100" y="60">1</text><circle cx="130" cy="104" r="12" /><text x="130" y="104">0</text></g>
        <circle cx="220" cy="60" r="12" /><text x="220" y="60">1</text>
        <circle cx="70" cy="104" r="12" /><text x="70" y="104">1</text>
        <text className="cap" x="14" y="124">The sequence must be a root-to-leaf path in the tree.</text>
      </svg>
    </div>
  )
}
