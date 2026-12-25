export default function OverviewVisual() {
  return (
    <div className="ov1458" role="img" aria-label="Two arrays are paired; picking a subsequence from each gives products that sum to a total, which is maximised">
      <style>{`
        .ov1458 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1458 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1458 .pick { fill: var(--primary); opacity: .6; animation: ov1458-pick 5s ease-in-out infinite; }
        .ov1458 .link { stroke: var(--primary); stroke-width: 1.5; stroke-dasharray: 4 3; }
        .ov1458 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1458 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1458-pick { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1458 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[2,1,-2].map((v,i) => <g key={i}><rect className={i!==1?'pick':'c'} x={14+i*52} y="16" width="40" height="28" rx="4" /><text x={34+i*52} y="30">{v}</text></g>)}
        {[3,-1].map((v,i) => <g key={i}><rect className={i===0?'pick':'c'} x={60+i*70} y="74" width="40" height="28" rx="4" /><text x={80+i*70} y="88">{v}</text></g>)}
        <text className="cap" x="14" y="122">Pick non-empty subsequences; the sum of their pairwise products is maximised.</text>
      </svg>
    </div>
  )
}
