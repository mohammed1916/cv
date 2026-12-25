export default function OverviewVisual() {
  return (
    <div className="ov1368" role="img" aria-label="A grid of arrows; turning an arrow costs one, and the cheapest route to the far corner is traced">
      <style>{`
        .ov1368 svg { width: 100%; max-width: 360px; height: auto; display: block; margin: 0 auto; }
        .ov1368 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1368 .route { fill: none; stroke: var(--primary); stroke-width: 3; stroke-dasharray: 200; stroke-dashoffset: 200; animation: ov1368-draw 5s ease-in-out infinite; }
        .ov1368 text { fill: var(--text-dim); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1368 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1368-draw { 0% { stroke-dashoffset: 200; } 70%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1368 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[0,1,2].flatMap(r => [0,1,2].map(c => <g key={r+'-'+c}><rect className="c" x={14+c*70} y={10+r*46} width="60" height="36" rx="5" /><text x={44+c*70} y={28+r*46}>{['→','↓','←','↑'][(r+c)%4]}</text></g>))}
        <path className="route" d="M44 28 L114 28 L114 120 L184 120" />
        <text className="cap" x="14" y="144">Changing an arrow costs one; reach the bottom-right cell.</text>
      </svg>
    </div>
  )
}
