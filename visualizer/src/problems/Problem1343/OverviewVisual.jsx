export default function OverviewVisual() {
  return (
    <div className="ov1343" role="img" aria-label="A fixed-size window slides across an array; each window average is compared against a threshold">
      <style>{`
        .ov1343 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1343 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1343 .win { fill: var(--primary); opacity: .2; stroke: var(--primary); stroke-width: 2; animation: ov1343-slide 5s steps(5) infinite; }
        .ov1343 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1343 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1343-slide { 0% { transform: translateX(0); } 100% { transform: translateX(150px); } }
        @media (prefers-reduced-motion: reduce) { .ov1343 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[2,4,6,8,10,12,3,5].map((v,i) => <g key={i}><rect className="c" x={12+i*37} y="34" width="32" height="30" rx="4" /><text x={28+i*37} y="49">{v}</text></g>)}
        <rect className="win" x="8" y="26" width="110" height="46" rx="5" />
        <text className="cap" x="12" y="98">Count windows whose average reaches the threshold.</text>
      </svg>
    </div>
  )
}
