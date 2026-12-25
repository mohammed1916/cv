export default function OverviewVisual() {
  return (
    <div className="ov1314" role="img" aria-label="A square window around each matrix cell is summed to fill the output cell">
      <style>{`
        .ov1314 svg { width: 100%; max-width: 360px; height: auto; display: block; margin: 0 auto; }
        .ov1314 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1314 .win { fill: var(--primary); opacity: .2; stroke: var(--primary); stroke-width: 2; animation: ov1314-move 6s steps(4) infinite; }
        .ov1314 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1314-move { 0% { transform: translate(0,0); } 25% { transform: translate(40px,0); } 50% { transform: translate(80px,0); } 75% { transform: translate(0,36px); } 100% { transform: translate(0,36px); } }
        @media (prefers-reduced-motion: reduce) { .ov1314 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[0,1,2,3].flatMap(r => [0,1,2,3].map(c => <rect key={r+'-'+c} className="c" x={12+c*40} y={10+r*32} width="36" height="28" rx="3" />))}
        <rect className="win" x="12" y="10" width="76" height="60" rx="4" />
        <text className="cap" x="12" y="144">Each output cell sums the block around it, clipped at edges.</text>
      </svg>
    </div>
  )
}
