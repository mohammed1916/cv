export default function OverviewVisual() {
  return (
    <div className="ov1424" role="img" aria-label="A jagged matrix is read along anti-diagonals, going from the bottom-left up toward the top-right">
      <style>{`
        .ov1424 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1424 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1424 .d { fill: var(--primary); opacity: .4; animation: ov1424-d 6s steps(1) infinite; }
        .ov1424 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1424 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1424-d { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1424 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[[1,2,3],[4,5],[6,7,8,9]].flatMap((row,r) => row.map((v,c) => <g key={r+'-'+c}><rect className={r+c===2?'d':'c'} x={14+c*44} y={12+r*40} width="38" height="30" rx="4" /><text x={33+c*44} y={27+r*40}>{v}</text></g>))}
        <text className="cap" x="14" y="144">Read each diagonal in turn, from the bottom-left.</text>
      </svg>
    </div>
  )
}
