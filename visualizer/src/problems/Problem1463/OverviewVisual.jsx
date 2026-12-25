export default function OverviewVisual() {
  return (
    <div className="ov1463" role="img" aria-label="Two robots start at the top corners of a grid and step down one row at a time, collecting cherries in their cells">
      <style>{`
        .ov1463 svg { width: 100%; max-width: 360px; height: auto; display: block; margin: 0 auto; }
        .ov1463 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1463 .r1 { fill: var(--primary); animation: ov1463-a 4s steps(3) infinite; }
        .ov1463 .r2 { fill: var(--text-dim); animation: ov1463-b 4s steps(3) infinite; }
        .ov1463 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1463 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1463-a { 0% { transform: translate(0,0); } 100% { transform: translate(0,96px); } }
        @keyframes ov1463-b { 0% { transform: translate(0,0); } 100% { transform: translate(72px,96px); } }
        @media (prefers-reduced-motion: reduce) { .ov1463 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 260 150">
        {[0,1,2,3].flatMap(r => [0,1,2].map(c => <rect key={r+'-'+c} className="c" x={14+c*76} y={10+r*28} width="68" height="24" rx="4" />))}
        <circle className="r1" cx="48" cy="22" r="7" /><circle className="r2" cx="200" cy="22" r="7" />
        <text className="cap" x="14" y="146">Both robots move down; each cell's cherries are taken once.</text>
      </svg>
    </div>
  )
}
