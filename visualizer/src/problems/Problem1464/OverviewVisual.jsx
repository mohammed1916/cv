export default function OverviewVisual() {
  return (
    <div className="ov1464" role="img" aria-label="Two different positions in an array are chosen; their values minus one are multiplied and the largest product is kept">
      <style>{`
        .ov1464 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1464 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1464 .pick { fill: var(--primary); opacity: .6; animation: ov1464-pick 4.5s ease-in-out infinite; }
        .ov1464 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1464 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1464-pick { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1464 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[3,4,5,2].map((v,i) => <g key={i}><rect className={i===1||i===2?'pick':'c'} x={14+i*76} y="20" width="60" height="34" rx="5" /><text x={44+i*76} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Two different positions: (a - 1) times (b - 1), largest wins.</text>
      </svg>
    </div>
  )
}
