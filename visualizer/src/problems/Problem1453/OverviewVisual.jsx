export default function OverviewVisual() {
  return (
    <div className="ov1453" role="img" aria-label="Darts scattered on a board; a circle of fixed radius is moved to cover the largest number of them">
      <style>{`
        .ov1453 svg { width: 100%; max-width: 340px; height: auto; display: block; margin: 0 auto; }
        .ov1453 .dart { fill: var(--primary); opacity: .7; }
        .ov1453 .ring { fill: none; stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 6 4; animation: ov1453-move 6s ease-in-out infinite; }
        .ov1453 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1453-move { 0%,100% { transform: translate(0,0); } 50% { transform: translate(40px,-20px); } }
        @media (prefers-reduced-motion: reduce) { .ov1453 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        {[[80,60],[92,72],[70,80],[110,58],[200,110],[210,90]].map(([x,y],i) => <circle key={i} className="dart" cx={x} cy={y} r="4" />)}
        <circle className="ring" cx="90" cy="70" r="40" />
        <text className="cap" x="14" y="140">Slide the dartboard circle to hold as many darts as possible.</text>
      </svg>
    </div>
  )
}
