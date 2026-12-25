export default function OverviewVisual() {
  return (
    <div className="ov1367" role="img" aria-label="A list of values is matched down a tree, starting from any node, moving to one child per step">
      <style>{`
        .ov1367 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1367 line { stroke: var(--border); stroke-width: 2; }
        .ov1367 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1367 .hit circle { fill: var(--primary); animation: ov1367-walk 4s steps(1) infinite; }
        .ov1367 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1367 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1367-walk { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1367 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="22" x2="90" y2="66" /><line x1="90" y1="66" x2="60" y2="110" /><line x1="160" y1="22" x2="230" y2="66" />
        <g className="hit"><circle cx="160" cy="22" r="13" /><text x="160" y="22">4</text><circle cx="90" cy="66" r="13" /><text x="90" y="66">2</text><circle cx="60" cy="110" r="13" /><text x="60" y="110">8</text></g>
        <circle cx="230" cy="66" r="13" /><text x="230" y="66">6</text>
        <text className="cap" x="130" y="112">Does the list appear as a path going down from some node?</text>
      </svg>
    </div>
  )
}
