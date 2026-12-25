export default function OverviewVisual() {
  return (
    <div className="ov1360" role="img" aria-label="A day counter advances from the earlier date to the later one, one calendar day at a time">
      <style>{`
        .ov1360 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1360 .cell { fill: var(--surface2); stroke: var(--border); }
        .ov1360 .tick { fill: var(--primary); animation: ov1360-tick 5s steps(7) infinite; }
        .ov1360 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1360 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1360-tick { 0% { transform: translateX(0); } 100% { transform: translateX(252px); } }
        @media (prefers-reduced-motion: reduce) { .ov1360 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {Array.from({length:8},(_,i)=> <g key={i}><rect className="cell" x={12+i*36} y="30" width="32" height="28" rx="4" /><text x={28+i*36} y="44">{i+1}</text></g>)}
        <rect className="tick" x="12" y="30" width="32" height="28" rx="4" opacity=".4" />
        <text className="cap" x="12" y="88">Step day by day from the first date to the second.</text>
      </svg>
    </div>
  )
}
