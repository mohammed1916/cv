export default function OverviewVisual() {
  return (
    <div className="ov1449" role="img" aria-label="Digits with costs fill a target total; the largest number of digits that sums exactly to the target is formed">
      <style>{`
        .ov1449 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1449 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1449 .pick { fill: var(--primary); opacity: .6; animation: ov1449-pick 4.5s ease-in-out infinite; }
        .ov1449 .tot { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; }
        .ov1449 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1449 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1449-pick { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1449 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[[1,4],[2,3],[3,6],[4,1]].map(([d,c],i) => <g key={d}><rect className={i%2===0?'pick':'c'} x={14+i*76} y="20" width="66" height="36" rx="5" /><text x={47+i*76} y="34">digit {d}</text><text x={47+i*76} y="49">cost {c}</text></g>)}
        <text className="cap" x="14" y="88">Spend exactly the target; the most digits wins, then the largest value.</text>
      </svg>
    </div>
  )
}
