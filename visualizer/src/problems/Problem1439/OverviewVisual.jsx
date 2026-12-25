export default function OverviewVisual() {
  return (
    <div className="ov1439" role="img" aria-label="Sorted rows are merged pairwise; sums are kept in a ranked list so the kth smallest is read off">
      <style>{`
        .ov1439 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1439 .r { fill: var(--surface2); stroke: var(--border); }
        .ov1439 .pick { fill: var(--primary); opacity: .6; animation: ov1439-pick 5s steps(1) infinite; }
        .ov1439 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1439 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1439-pick { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1439 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[[1,4],[2,5],[3,6]].map((row,r) => <g key={r}>{row.map((v,c) => <rect key={c} className={c===0&&r===0?'pick':'r'} x={14+c*44} y={14+r*32} width="38" height="26" rx="4" />)}<text x="160" y={28+r*32}>row {r+1}</text></g>)}
        <text className="cap" x="14" y="122">Pick one value per row; sums ranked from smallest to kth.</text>
      </svg>
    </div>
  )
}
