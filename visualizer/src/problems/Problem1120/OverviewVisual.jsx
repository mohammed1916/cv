export default function OverviewVisual() {
  return (
    <figure className="ov1120" aria-label="Find the subtree whose average value is largest">
      <style>{`
        .ov1120 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1120 svg { width: 230px; height: 120px; overflow: visible; }
        .ov1120 line { stroke: var(--border); stroke-width: 2; }
        .ov1120 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1120 .sub circle { stroke: var(--primary); animation: ov1120-glow 4s ease-in-out infinite; }
        .ov1120 .sub circle:nth-of-type(2) { animation-delay: .5s; }
        @keyframes ov1120-glow { 0%, 100% { fill: var(--surface2) } 50% { fill: var(--primary) } }
        .ov1120 text { font-size: 10px; fill: var(--text); text-anchor: middle; }
        .ov1120 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1120 .sub circle { animation: none } }
      `}</style>
      <svg viewBox="0 0 230 120" role="img" aria-label="tree with highlighted subtree">
        <line x1="115" y1="16" x2="60" y2="60" /><line x1="115" y1="16" x2="170" y2="60" />
        <line x1="60" y1="60" x2="35" y2="104" /><line x1="60" y1="60" x2="85" y2="104" />
        <circle cx="115" cy="16" r="12" /><text x="115" y="20">4</text>
        <g className="sub"><circle cx="60" cy="60" r="12" /><text x="60" y="64">2</text></g>
        <circle cx="170" cy="60" r="12" /><text x="170" y="64">6</text>
        <circle cx="35" cy="104" r="12" /><text x="35" y="108">1</text>
        <circle cx="85" cy="104" r="12" /><text x="85" y="108">3</text>
      </svg>
      <div className="note">every node is the top of a subtree; compare the averages of all of them</div>
    </figure>
  )
}
