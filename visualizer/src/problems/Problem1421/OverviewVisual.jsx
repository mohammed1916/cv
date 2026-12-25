export default function OverviewVisual() {
  return (
    <div className="ov1421" role="img" aria-label="A lookup table of id and year pairs; each query finds the matching value or reports zero when no row exists">
      <style>{`
        .ov1421 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1421 .row { fill: var(--surface2); stroke: var(--border); }
        .ov1421 .hit { fill: var(--primary); opacity: .55; animation: ov1421-hit 4s ease-in-out infinite; }
        .ov1421 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1421 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1421-hit { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1421 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {[[1,2019,100],[1,2020,80],[2,2019,0]].map(([id,y,v],i) => <g key={i}><rect className={i===1?'hit':'row'} x="14" y={14+i*26} width="150" height="20" rx="4" /><text x="22" y={24+i*26}>id {id}  year {y}  value {v}</text></g>)}
        <text className="cap" x="14" y="104">Query (id, year): return the value, or zero when no row matches.</text>
      </svg>
    </div>
  )
}
