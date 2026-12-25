export default function OverviewVisual() {
  return (
    <div className="ov1436" role="img" aria-label="Trips point from one city to another; the city that is never the starting point of a trip is found">
      <style>{`
        .ov1436 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1436 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1436 .end { fill: var(--primary); animation: ov1436-end 4s ease-in-out infinite; }
        .ov1436 line { stroke: var(--border); stroke-width: 2; marker-end: none; }
        .ov1436 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1436 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1436-end { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1436 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        <line x1="70" y1="30" x2="150" y2="30" /><line x1="150" y1="30" x2="230" y2="80" />
        <circle className="c" cx="70" cy="30" r="20" /><text x="70" y="30">A</text>
        <circle className="c" cx="150" cy="30" r="20" /><text x="150" y="30">B</text>
        <circle className="end" cx="230" cy="80" r="20" /><text x="230" y="80">C</text>
        <text className="cap" x="14" y="112">Find the destination city that no trip starts from.</text>
      </svg>
    </div>
  )
}
