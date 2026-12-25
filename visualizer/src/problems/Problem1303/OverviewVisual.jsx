export default function OverviewVisual() {
  return (
    <div className="ov1303" role="img" aria-label="Employees grouped into teams; each person is shown with the size of their team">
      <style>{`
        .ov1303 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1303 .team { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
        .ov1303 .p { fill: var(--primary); animation: ov1303-pulse 3s ease-in-out infinite; }
        .ov1303 .cap { fill: var(--text-dim); font-size: 10px; }
        .ov1303 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        @keyframes ov1303-pulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1303 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="team" x="10" y="14" width="140" height="94" rx="8" />
        <rect className="team" x="170" y="14" width="140" height="50" rx="8" />
        {[0,1,2].map(i => <g key={i}><circle className="p" cx={40+i*44} cy="46" r="12" /><text x={40+i*44} y="46">{i+1}</text></g>)}
        {[0,1].map(i => <g key={i}><circle className="p" cx={200+i*50} cy="34" r="12" style={{animationDelay:'.5s'}} /><text x={200+i*50} y="34">{i+4}</text></g>)}
        <text className="cap" x="10" y="124">Each person's answer is the number of people in their team.</text>
      </svg>
    </div>
  )
}
