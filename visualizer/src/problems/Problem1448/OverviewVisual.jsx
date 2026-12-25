export default function OverviewVisual() {
  return (
    <div className="ov1448" role="img" aria-label="A tree where a node is marked good when no value above it on the path is bigger than it">
      <style>{`
        .ov1448 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1448 line { stroke: var(--border); stroke-width: 2; }
        .ov1448 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1448 .good circle { fill: var(--primary); animation: ov1448-good 3.5s ease-in-out infinite; }
        .ov1448 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1448 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1448-good { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1448 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="20" x2="100" y2="60" /><line x1="160" y1="20" x2="230" y2="60" /><line x1="100" y1="60" x2="60" y2="104" />
        <g className="good"><circle cx="160" cy="20" r="13" /><text x="160" y="20">3</text><circle cx="230" cy="60" r="13" /><text x="230" y="60">4</text></g>
        <circle cx="100" cy="60" r="13" /><text x="100" y="60">1</text>
        <circle cx="60" cy="104" r="13" /><text x="60" y="104">5</text>
        <text className="cap" x="14" y="124">Count nodes at least as large as every value above them.</text>
      </svg>
    </div>
  )
}
