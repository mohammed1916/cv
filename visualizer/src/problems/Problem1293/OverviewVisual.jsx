export default function OverviewVisual() {
  return (
    <div className="ov1293" role="img" aria-label="A grid with walls; a path from top-left to bottom-right may break through a limited number of walls">
      <style>{`
        .ov1293 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1293 .open { fill: var(--surface2); stroke: var(--border); }
        .ov1293 .wall { fill: var(--text-dim); opacity: .6; }
        .ov1293 .path { fill: none; stroke: var(--primary); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 200; stroke-dashoffset: 200; animation: ov1293-draw 5s ease-in-out infinite; }
        .ov1293 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1293-draw { 0% { stroke-dashoffset: 200; } 60%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1293 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        {[0,1,2,3,4].flatMap(r => [0,1,2,3,4].map(c => <rect key={r+'-'+c} className={(r*5+c)%4===1 ? 'wall' : 'open'} x={14+c*44} y={10+r*32} width="40" height="28" rx="3" />))}
        <path className="path" d="M34 24 L34 88 L122 88 L122 152 L210 152" />
        <text className="cap" x="14" y="168">Remove up to k walls; find the shortest route to the far corner.</text>
      </svg>
    </div>
  )
}
