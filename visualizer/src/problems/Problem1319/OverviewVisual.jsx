export default function OverviewVisual() {
  return (
    <div className="ov1319" role="img" aria-label="Spare cables move from crowded computers to isolated ones until every computer is connected">
      <style>{`
        .ov1319 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1319 .pc { fill: var(--surface2); stroke: var(--primary); }
        .ov1319 .link { stroke: var(--border); stroke-width: 2; }
        .ov1319 .new { stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 60; stroke-dashoffset: 60; animation: ov1319-cable 4.5s ease-in-out infinite; }
        .ov1319 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1319 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1319-cable { 0% { stroke-dashoffset: 60; } 60%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1319 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line className="link" x1="50" y1="40" x2="130" y2="40" /><line className="link" x1="130" y1="40" x2="130" y2="100" />
        <line className="new" x1="130" y1="100" x2="230" y2="100" />
        <circle className="pc" cx="50" cy="40" r="14" /><text x="50" y="40">1</text>
        <circle className="pc" cx="130" cy="40" r="14" /><text x="130" y="40">2</text>
        <circle className="pc" cx="130" cy="100" r="14" /><text x="130" y="100">3</text>
        <circle className="pc" cx="230" cy="100" r="14" /><text x="230" y="100">4</text>
        <text className="cap" x="14" y="140">Move cables from spare links; count the moves needed.</text>
      </svg>
    </div>
  )
}
