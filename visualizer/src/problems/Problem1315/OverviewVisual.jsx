export default function OverviewVisual() {
  return (
    <div className="ov1315" role="img" aria-label="In a tree, a node with an even-valued grandparent is marked and its value added">
      <style>{`
        .ov1315 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1315 line { stroke: var(--border); stroke-width: 2; }
        .ov1315 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1315 .hit circle { fill: var(--primary); animation: ov1315-hit 3.5s ease-in-out infinite; }
        .ov1315 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1315 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1315-hit { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1315 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 170">
        <line x1="160" y1="22" x2="100" y2="66" /><line x1="100" y1="66" x2="60" y2="114" /><line x1="100" y1="66" x2="140" y2="114" />
        <line x1="160" y1="22" x2="230" y2="66" /><line x1="230" y1="66" x2="270" y2="114" />
        <circle cx="160" cy="22" r="13" /><text x="160" y="22">6</text>
        <circle cx="100" cy="66" r="13" /><text x="100" y="66">7</text>
        <circle cx="230" cy="66" r="13" /><text x="230" y="66">9</text>
        <g className="hit"><circle cx="60" cy="114" r="13" /><text x="60" y="114">2</text><circle cx="140" cy="114" r="13" /><text x="140" y="114">5</text><circle cx="270" cy="114" r="13" /><text x="270" y="114">4</text></g>
        <text className="cap" x="14" y="152">Mark the grandchildren of even-valued nodes and add them.</text>
      </svg>
    </div>
  )
}
