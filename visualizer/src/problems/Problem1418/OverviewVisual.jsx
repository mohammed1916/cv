export default function OverviewVisual() {
  return (
    <div className="ov1418" role="img" aria-label="Orders are tallied in a grid: one row per table, one column per food, each order adds a tick">
      <style>{`
        .ov1418 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1418 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1418 .tick { fill: var(--primary); animation: ov1418-tick 5s steps(1) infinite; opacity: 0; }
        .ov1418 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1418 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1418-tick { 0%,20% { opacity: 0; } 25%,100% { opacity: .7; } }
        @media (prefers-reduced-motion: reduce) { .ov1418 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {['Pizza','Pasta','Soup'].map((f,i) => <text key={f} x={80+i*70} y="14">{f}</text>)}
        {[1,2,3].map((t,r) => <g key={t}><text x="26" y={36+r*28}>T{t}</text>{[0,1,2].map(c => <rect key={c} className="c" x={62+c*70} y={26+r*28} width="56" height="22" rx="4" />)}</g>)}
        <rect className="tick" x="62" y="26" width="56" height="22" rx="4" />
        <rect className="tick" x="132" y="54" width="56" height="22" rx="4" style={{animationDelay:'1.5s'}} />
        <text className="cap" x="14" y="122">One row per table, one column per food; count each order.</text>
      </svg>
    </div>
  )
}
