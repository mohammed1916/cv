export default function OverviewVisual() {
  return (
    <div className="ov1348" role="img" aria-label="Timestamps are dropped on a timeline and counted into buckets of a fixed size">
      <style>{`
        .ov1348 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1348 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1348 .dot { fill: var(--primary); animation: ov1348-drop 4s ease-in infinite; }
        .ov1348 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        .ov1348 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1348-drop { 0%,100% { transform: translateY(-20px); opacity: 0; } 20%,80% { transform: translateY(0); opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1348 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[0,1,2,3].map(i => <g key={i}><rect className="b" x={12+i*76} y="50" width="70" height="40" rx="5" /><text x={47+i*76} y="104">bucket {i+1}</text></g>)}
        <circle className="dot" cx="40" cy="40" r="5" /><circle className="dot" cx="50" cy="40" r="5" style={{animationDelay:'.4s'}} />
        <circle className="dot" cx="120" cy="40" r="5" style={{animationDelay:'.8s'}} />
        <text className="cap" x="12" y="20">Timestamps fall into the bucket of their window.</text>
      </svg>
    </div>
  )
}
