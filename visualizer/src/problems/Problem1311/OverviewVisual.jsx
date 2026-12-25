export default function OverviewVisual() {
  return (
    <div className="ov1311" role="img" aria-label="A friend graph; people k steps away are found and their watched items are counted">
      <style>{`
        .ov1311 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1311 .n { fill: var(--surface2); stroke: var(--border); }
        .ov1311 .ring { fill: none; stroke: var(--primary); stroke-width: 2; animation: ov1311-ring 4s ease-out infinite; transform-origin: 160px 70px; }
        .ov1311 .k { fill: var(--primary); animation: ov1311-k 4s ease-in-out infinite; }
        .ov1311 line { stroke: var(--border); stroke-width: 1.5; }
        .ov1311 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1311 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1311-ring { 0% { transform: scale(.4); opacity: 1; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes ov1311-k { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1311 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <circle className="ring" cx="160" cy="70" r="30" />
        <line x1="160" y1="70" x2="90" y2="40" /><line x1="160" y1="70" x2="230" y2="40" /><line x1="90" y1="40" x2="50" y2="100" />
        <line x1="230" y1="40" x2="280" y2="100" />
        <circle className="n" cx="160" cy="70" r="14" /><text x="160" y="70">you</text>
        <circle className="k" cx="90" cy="40" r="13" /><circle className="k" cx="230" cy="40" r="13" />
        <circle className="n" cx="50" cy="100" r="13" /><circle className="n" cx="280" cy="100" r="13" />
        <text className="cap" x="12" y="140">Only friends exactly k steps away count. Rank their picks.</text>
      </svg>
    </div>
  )
}
