export default function OverviewVisual() {
  return (
    <div className="ov1351" role="img" aria-label="A sorted grid: each row and column decreases, and negative cells are counted from the bottom-left corner">
      <style>{`
        .ov1351 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1351 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1351 .neg { fill: var(--primary); animation: ov1351-neg 4s ease-in-out infinite; }
        .ov1351 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1351 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1351-neg { 0%,100% { opacity: .3; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1351 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        {[[4,3,2,-1],[3,2,-1,-1],[1,-1,-2,-3],[-1,-2,-3,-4]].flatMap((row,r) => row.map((v,c) => <g key={r+'-'+c}><rect className={v<0?'neg':'c'} x={12+c*54} y={10+r*38} width="48" height="30" rx="4" /><text x={36+c*54} y={25+r*38}>{v}</text></g>))}
        <text className="cap" x="12" y="164">Walk from the bottom-left corner to count negatives.</text>
      </svg>
    </div>
  )
}
