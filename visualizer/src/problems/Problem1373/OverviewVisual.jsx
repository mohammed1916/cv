export default function OverviewVisual() {
  return (
    <div className="ov1373" role="img" aria-label="Subtrees are checked for the search-tree rule; the subtree with the largest valid sum is highlighted">
      <style>{`
        .ov1373 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1373 line { stroke: var(--border); stroke-width: 2; }
        .ov1373 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1373 .ok circle { fill: var(--primary); animation: ov1373-ok 4s ease-in-out infinite; }
        .ov1373 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1373 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1373-ok { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1373 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="20" x2="100" y2="60" /><line x1="160" y1="20" x2="230" y2="60" /><line x1="100" y1="60" x2="60" y2="104" /><line x1="100" y1="60" x2="140" y2="104" />
        <g className="ok"><circle cx="100" cy="60" r="13" /><text x="100" y="60">3</text><circle cx="60" cy="104" r="13" /><text x="60" y="104">1</text><circle cx="140" cy="104" r="13" /><text x="140" y="104">4</text></g>
        <circle cx="160" cy="20" r="13" /><text x="160" y="20">2</text>
        <circle cx="230" cy="60" r="13" /><text x="230" y="60">6</text>
        <text className="cap" x="14" y="124">Biggest sum of a subtree that is a valid search tree.</text>
      </svg>
    </div>
  )
}
