export default function OverviewVisual() {
  return (
    <div className="ov1283" role="img" aria-label="Bars divided by a rising divisor shrink until their rounded-up sum fits the threshold">
      <style>{`
        .ov1283 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1283 .bar { fill: var(--primary); opacity: .7; transform-origin: 0 0; animation: ov1283-shrink 5s ease-in-out infinite; }
        .ov1283 .limit { stroke: var(--text-dim); stroke-dasharray: 4 3; }
        .ov1283 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1283-shrink { 0%,100% { transform: scaleX(1); } 60%,100% { transform: scaleX(.4); } }
        @media (prefers-reduced-motion: reduce) { .ov1283 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="bar" x="20" y="20" width="260" height="18" rx="3" />
        <rect className="bar" x="20" y="50" width="200" height="18" rx="3" style={{animationDelay:'.3s'}} />
        <rect className="bar" x="20" y="80" width="140" height="18" rx="3" style={{animationDelay:'.6s'}} />
        <line className="limit" x1="120" y1="8" x2="120" y2="112" />
        <text className="cap" x="20" y="134">Increase the divisor until the rounded-up sum is within the threshold.</text>
      </svg>
    </div>
  )
}
