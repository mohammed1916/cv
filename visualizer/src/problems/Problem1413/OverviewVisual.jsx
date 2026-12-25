export default function OverviewVisual() {
  return (
    <div className="ov1413" role="img" aria-label="A running total moves through a list of numbers; the starting value is raised until the total never drops below one">
      <style>{`
        .ov1413 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1413 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1413 .line { fill: none; stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 200; stroke-dashoffset: 200; animation: ov1413-draw 5s ease-in-out infinite; }
        .ov1413 .floor { stroke: var(--text-dim); stroke-dasharray: 4 3; }
        .ov1413 text { fill: var(--text); font-size: 10px; text-anchor: middle; }
        .ov1413 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1413-draw { 0% { stroke-dashoffset: 200; } 70%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1413 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line className="floor" x1="14" y1="100" x2="306" y2="100" />
        <polyline className="line" points="20,40 60,80 100,70 140,96 180,60 220,90 260,50" />
        <text className="cap" x="14" y="118">Pick the smallest start so the running total never falls below 1.</text>
      </svg>
    </div>
  )
}
