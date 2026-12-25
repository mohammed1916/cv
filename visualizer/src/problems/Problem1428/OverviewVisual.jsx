export default function OverviewVisual() {
  return (
    <div className="ov1428" role="img" aria-label="A binary matrix that can only be probed cell by cell; a search walks from the top-right toward the left to find the leftmost one">
      <style>{`
        .ov1428 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1428 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1428 .one { fill: var(--primary); opacity: .45; }
        .ov1428 .probe { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1428-walk 6s steps(4) infinite; }
        .ov1428 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1428 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1428-walk { 0% { transform: translate(0,0); } 50% { transform: translate(-60px,0); } 100% { transform: translate(-60px,40px); } }
        @media (prefers-reduced-motion: reduce) { .ov1428 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[[0,0,0,0,1],[0,0,1,1,1],[0,0,0,1,1],[0,0,0,0,0]].flatMap((row,r) => row.map((v,c) => <rect key={r+'-'+c} className={v?'one':'c'} x={14+c*44} y={10+r*32} width="40" height="28" rx="3" />))}
        <rect className="probe" x="190" y="10" width="40" height="28" rx="3" />
        <text className="cap" x="14" y="144">Only a get(row, col) probe is allowed; find the leftmost one.</text>
      </svg>
    </div>
  )
}
