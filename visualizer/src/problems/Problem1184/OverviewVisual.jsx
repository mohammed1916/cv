export default function OverviewVisual() {
  return (
    <figure className="ov1184" aria-label="On a circular route, compare the two arcs between two stops and take the shorter">
      <style>{`
        .ov1184 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1184 svg { width: 200px; height: 140px; overflow: visible; }
        .ov1184 .ring { fill: none; stroke: var(--border); stroke-width: 4; }
        .ov1184 .arc { fill: none; stroke: var(--primary); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 200; animation: ov1184-draw 4s ease-in-out infinite; }
        .ov1184 .arc.b { animation-delay: 2s; }
        @keyframes ov1184-draw { 0%, 100% { stroke-dashoffset: 200; opacity: .4 } 50% { stroke-dashoffset: 0; opacity: 1 } }
        .ov1184 text { font-size: 10px; fill: var(--text); text-anchor: middle; }
        .ov1184 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1184 .arc { animation: none } }
      `}</style>
      <svg viewBox="0 0 200 140" role="img" aria-label="circular route with two arcs">
        <circle className="ring" cx="100" cy="70" r="50" />
        <path className="arc" d="M 150 70 A 50 50 0 0 1 100 120" />
        <path className="arc b" d="M 150 70 A 50 50 0 0 0 100 20 A 50 50 0 0 0 50 70 A 50 50 0 0 0 100 120" fill="none" />
        <text x="150" y="66">S</text><text x="100" y="134">T</text>
      </svg>
      <div className="note">the route runs both ways around the loop; take the shorter total of the two arcs</div>
    </figure>
  )
}
