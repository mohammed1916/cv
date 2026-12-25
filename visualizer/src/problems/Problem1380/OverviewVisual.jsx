export default function OverviewVisual() {
  return (
    <div className="ov1380" role="img" aria-label="In a matrix, cells that are the smallest in their row and largest in their column are highlighted">
      <style>{`
        .ov1380 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1380 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1380 .lucky { fill: var(--primary); animation: ov1380-pulse 3.5s ease-in-out infinite; }
        .ov1380 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1380 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1380-pulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1380 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[[3,7,8],[9,11,5],[1,2,6]].flatMap((row,r) => row.map((v,c) => <g key={r+'-'+c}><rect className={r===1&&c===0 ? 'lucky' : 'c'} x={12+c*74} y={10+r*42} width="66" height="34" rx="5" /><text x={45+c*74} y={27+r*42}>{v}</text></g>))}
        <text className="cap" x="12" y="144">Row minimum that is also a column maximum.</text>
      </svg>
    </div>
  )
}
