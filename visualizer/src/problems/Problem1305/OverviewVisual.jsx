export default function OverviewVisual() {
  return (
    <div className="ov1305" role="img" aria-label="Two search trees are walked in order and their values are merged into one sorted row">
      <style>{`
        .ov1305 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1305 .tree { fill: var(--surface2); stroke: var(--border); }
        .ov1305 .out { fill: var(--primary); opacity: .6; animation: ov1305-add 5s steps(1) infinite; opacity: 0; }
        .ov1305 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1305 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1305-add { 0%,10% { opacity: 0; } 15%,100% { opacity: .6; } }
        @media (prefers-reduced-motion: reduce) { .ov1305 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="tree" x="20" y="10" width="120" height="50" rx="6" /><text x="80" y="35">tree A: 2 4 7</text>
        <rect className="tree" x="180" y="10" width="120" height="50" rx="6" /><text x="240" y="35">tree B: 1 3 9</text>
        {[1,2,3,4,7,9].map((v,i) => <g key={v}><rect className="out" x={14+i*50} y="90" width="42" height="26" rx="4" /><text x={35+i*50} y="103">{v}</text></g>)}
        <text className="cap" x="14" y="140">Read each tree in order, then merge the two sorted lists.</text>
      </svg>
    </div>
  )
}
