export default function OverviewVisual() {
  return (
    <div className="ov1338" role="img" aria-label="Values are counted and the most frequent values are removed first until half of the array is gone">
      <style>{`
        .ov1338 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1338 .bar { fill: var(--primary); opacity: .6; transform-origin: 50% 100%; animation: ov1338-drop 5s ease-in-out infinite; }
        .ov1338 .half { stroke: var(--text-dim); stroke-dasharray: 4 3; }
        .ov1338 text { fill: var(--text); font-size: 10px; text-anchor: middle; }
        .ov1338 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1338-drop { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(.3); } }
        @media (prefers-reduced-motion: reduce) { .ov1338 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        {[8,5,3,2,1,1].map((n,i) => <g key={i}><rect className="bar" x={20+i*46} y={110-n*12} width="34" height={n*12} rx="4" style={{animationDelay:`${i*.15}s`}} /><text x={37+i*46} y="124">{n}</text></g>)}
        <line className="half" x1="10" y1="60" x2="310" y2="60" />
        <text className="cap" x="14" y="142">Remove the most common values first, until half is gone.</text>
      </svg>
    </div>
  )
}
