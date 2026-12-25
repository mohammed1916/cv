export default function OverviewVisual() {
  return (
    <div className="ov1337" role="img" aria-label="Rows of soldiers, each with a count of standing soldiers; the rows with the fewest are picked and ordered">
      <style>{`
        .ov1337 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1337 .row { fill: var(--surface2); stroke: var(--border); }
        .ov1337 .pick { fill: var(--primary); opacity: .6; animation: ov1337-pick 4s ease-in-out infinite; }
        .ov1337 .bar { fill: var(--primary); opacity: .25; }
        .ov1337 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1337 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1337-pick { 0%,100% { opacity: .25; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1337 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        {[4,1,3,1,2].map((n,i) => <g key={i}><rect className={n<=1?'pick':'row'} x="14" y={10+i*24} width="180" height="18" rx="4" /><rect className="bar" x="14" y={10+i*24} width={n*36} height="18" rx="4" /><text x="202" y={19+i*24}>row {i} : {n}</text></g>)}
        <text className="cap" x="14" y="140">Pick the k weakest rows; ties go to the lower row number.</text>
      </svg>
    </div>
  )
}
