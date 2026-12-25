export default function OverviewVisual() {
  return (
    <div className="ov1394" role="img" aria-label="Counts of each value are shown; the largest value whose count equals the value itself is highlighted">
      <style>{`
        .ov1394 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1394 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1394 .lucky { fill: var(--primary); animation: ov1394-lucky 3.5s ease-in-out infinite; }
        .ov1394 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1394 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1394-lucky { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1394 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[[2,2],[3,1],[4,4],[5,1]].map(([v,c],i) => <g key={v}><rect className={v===c||(v===4&&c===4)?'lucky':'c'} x={14+i*76} y="20" width="64" height="40" rx="6" /><text x={46+i*76} y="34">v {v}</text><text x={46+i*76} y="50">x{c}</text></g>)}
        <text className="cap" x="14" y="94">Pick the largest value whose count equals itself.</text>
      </svg>
    </div>
  )
}
