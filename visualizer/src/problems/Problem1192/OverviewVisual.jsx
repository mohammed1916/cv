export default function OverviewVisual() {
  return (
    <figure className="ov1192" aria-label="Find the connections whose removal splits the network into pieces">
      <style>{`
        .ov1192 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1192 svg { width: 230px; height: 120px; overflow: visible; }
        .ov1192 line { stroke: var(--border); stroke-width: 2; }
        .ov1192 .bridge { stroke: var(--primary); stroke-width: 3; animation: ov1192-cut 3.6s ease-in-out infinite; }
        @keyframes ov1192-cut { 0%, 100% { stroke-dasharray: 0 0; opacity: 1 } 50% { stroke-dasharray: 4 4; opacity: .5 } }
        .ov1192 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1192 text { font-size: 10px; fill: var(--text); text-anchor: middle; dominant-baseline: middle; }
        .ov1192 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1192 .bridge { animation: none } }
      `}</style>
      <svg viewBox="0 0 230 120" role="img" aria-label="two groups joined by one link">
        <line x1="40" y1="30" x2="70" y2="70" /><line x1="70" y1="70" x2="40" y2="100" /><line x1="40" y1="30" x2="40" y2="100" />
        <line className="bridge" x1="70" y1="70" x2="160" y2="70" />
        <line x1="160" y1="70" x2="190" y2="30" /><line x1="160" y1="70" x2="190" y2="100" /><line x1="190" y1="30" x2="190" y2="100" />
        {[[40, 30], [70, 70], [40, 100], [160, 70], [190, 30], [190, 100]].map(([x, y], i) => (
          <g key={i}><circle cx={x} cy={y} r="10" /><text x={x} y={y}>{i}</text></g>
        ))}
      </svg>
      <div className="note">a link is critical when its removal leaves two parts with no route between them</div>
    </figure>
  )
}
