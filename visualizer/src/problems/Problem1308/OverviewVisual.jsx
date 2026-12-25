export default function OverviewVisual() {
  return (
    <div className="ov1308" role="img" aria-label="Scores by day are added up in two separate running lines, one per group">
      <style>{`
        .ov1308 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1308 .line { fill: none; stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 220; stroke-dashoffset: 220; animation: ov1308-draw 5s ease-out infinite; }
        .ov1308 .line2 { stroke: var(--text-dim); animation-delay: .6s; }
        .ov1308 .axis { stroke: var(--border); }
        .ov1308 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1308-draw { 0% { stroke-dashoffset: 220; } 80%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1308 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line className="axis" x1="30" y1="120" x2="300" y2="120" />
        <line className="axis" x1="30" y1="20" x2="30" y2="120" />
        <polyline className="line" points="40,110 90,95 140,80 190,60 240,40 290,25" />
        <polyline className="line line2" points="40,118 90,112 140,104 190,96 240,88 290,80" />
        <text className="cap" x="30" y="140">Each day adds that day's score to the group's running total.</text>
      </svg>
    </div>
  )
}
