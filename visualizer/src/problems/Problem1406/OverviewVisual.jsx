export default function OverviewVisual() {
  return (
    <div className="ov1406" role="img" aria-label="Two players take stones from either end of a row, and the score gap between them is tracked">
      <style>{`
        .ov1406 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1406 .s { fill: var(--surface2); stroke: var(--border); }
        .ov1406 .take { fill: var(--primary); opacity: .6; animation: ov1406-take 5s steps(1) infinite; }
        .ov1406 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1406 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1406-take { 0%,100% { transform: translateX(0); } 50% { transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) { .ov1406 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[5,3,9,1,7].map((v,i) => <g key={i}><rect className={i===0||i===4?'take':'s'} x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Each turn, take from either end; the best score difference wins.</text>
      </svg>
    </div>
  )
}
