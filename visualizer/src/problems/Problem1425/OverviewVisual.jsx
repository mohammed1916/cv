export default function OverviewVisual() {
  return (
    <div className="ov1425" role="img" aria-label="Values are chosen so that consecutive chosen indices are at most k apart; the best total is kept">
      <style>{`
        .ov1425 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1425 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1425 .pick { fill: var(--primary); opacity: .6; animation: ov1425-pick 5s ease-in-out infinite; }
        .ov1425 .arc { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 5 3; }
        .ov1425 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1425 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1425-pick { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1425 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {[10,-2,5,-1,7,3].map((v,i) => <g key={i}><rect className={[0,2,4].includes(i)?'pick':'c'} x={14+i*50} y="44" width="40" height="30" rx="5" /><text x={34+i*50} y="59">{v}</text></g>)}
        <path className="arc" d="M34 44 Q84 10 134 44 T234 44" />
        <text className="cap" x="14" y="100">Pick a subsequence where neighbours are at most k indices apart.</text>
      </svg>
    </div>
  )
}
