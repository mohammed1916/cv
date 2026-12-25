export default function OverviewVisual() {
  return (
    <div className="ov1352" role="img" aria-label="Numbers are added to a list; a query asks for the product of the last k numbers">
      <style>{`
        .ov1352 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1352 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1352 .last { fill: var(--primary); opacity: .5; animation: ov1352-win 5s steps(4) infinite; }
        .ov1352 .win { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 4 3; }
        .ov1352 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1352 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1352-win { 0%,100% { opacity: .3; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1352 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[3,7,2,5,4,6].map((v,i) => <g key={i}><rect className={i>=3?'last':'c'} x={12+i*48} y="22" width="40" height="32" rx="5" /><text x={32+i*48} y="38">{v}</text></g>)}
        <rect className="win" x="156" y="16" width="150" height="44" rx="6" />
        <text className="cap" x="12" y="88">add(value) appends; getProd(k) multiplies the last k values.</text>
      </svg>
    </div>
  )
}
