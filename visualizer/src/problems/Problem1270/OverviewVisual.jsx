export default function OverviewVisual() {
  return (
    <figure className="ov1270" aria-label="List every employee who reports to a manager directly or through a chain of managers">
      <style>{`
        .ov1270 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1270 svg { width: 230px; height: 120px; overflow: visible; }
        .ov1270 line { stroke: var(--border); stroke-width: 2; }
        .ov1270 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1270 .under circle { stroke: var(--primary); animation: ov1270-glow 3.6s ease-in-out infinite; }
        .ov1270 .under.b circle { animation-delay: .6s; }
        @keyframes ov1270-glow { 0%, 100% { fill: var(--surface2) } 50% { fill: var(--primary) } }
        .ov1270 text { font-size: 9px; fill: var(--text); text-anchor: middle; dominant-baseline: middle; }
        .ov1270 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1270 .under circle { animation: none } }
      `}</style>
      <svg viewBox="0 0 230 120" role="img" aria-label="manager tree with all reports highlighted">
        <line x1="115" y1="16" x2="60" y2="60" /><line x1="115" y1="16" x2="170" y2="60" />
        <line x1="60" y1="60" x2="35" y2="104" /><line x1="60" y1="60" x2="85" y2="104" />
        <circle cx="115" cy="16" r="11" /><text x="115" y="16">M</text>
        <g className="under"><circle cx="60" cy="60" r="11" /><text x="60" y="60">A</text></g>
        <circle cx="170" cy="60" r="11" /><text x="170" y="60">B</text>
        <g className="under b"><circle cx="35" cy="104" r="11" /><text x="35" y="104">C</text></g>
        <g className="under"><circle cx="85" cy="104" r="11" /><text x="85" y="104">D</text></g>
      </svg>
      <div className="note">follow each manager link downward; everyone reached below the given manager belongs in the list</div>
    </figure>
  )
}
