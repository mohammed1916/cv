export default function OverviewVisual() {
  return (
    <div className="ov1376" role="img" aria-label="A company tree; news spreads from the head down to each employee, and the slowest branch sets the total time">
      <style>{`
        .ov1376 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1376 line { stroke: var(--border); stroke-width: 2; }
        .ov1376 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1376 .wave circle { fill: var(--primary); animation: ov1376-wave 4s ease-in-out infinite; }
        .ov1376 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1376 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1376-wave { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1376 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="20" x2="90" y2="60" /><line x1="160" y1="20" x2="230" y2="60" /><line x1="90" y1="60" x2="60" y2="104" /><line x1="230" y1="60" x2="260" y2="104" />
        <g className="wave"><circle cx="160" cy="20" r="13" /><text x="160" y="20">head</text></g>
        <circle cx="90" cy="60" r="13" /><circle cx="230" cy="60" r="13" />
        <circle cx="60" cy="104" r="13" /><circle cx="260" cy="104" r="13" />
        <text className="cap" x="14" y="124">Each manager passes news to their team: find the slowest path.</text>
      </svg>
    </div>
  )
}
