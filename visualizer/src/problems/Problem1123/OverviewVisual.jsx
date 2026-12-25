export default function OverviewVisual() {
  return (
    <figure className="ov1123" aria-label="Find the lowest node above all the deepest leaves">
      <style>{`
        .ov1123 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1123 svg { width: 230px; height: 120px; overflow: visible; }
        .ov1123 line { stroke: var(--border); stroke-width: 2; }
        .ov1123 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1123 .deep circle { stroke: var(--primary); }
        .ov1123 .lca circle { fill: var(--primary); animation: ov1123-pulse 3.6s ease-in-out infinite; }
        @keyframes ov1123-pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.15) } }
        .ov1123 .lca circle { transform-box: fill-box; transform-origin: center; }
        .ov1123 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1123 .lca circle { animation: none } }
      `}</style>
      <svg viewBox="0 0 230 120" role="img" aria-label="tree with the deepest leaves">
        <line x1="115" y1="16" x2="60" y2="60" /><line x1="115" y1="16" x2="170" y2="60" />
        <line x1="60" y1="60" x2="35" y2="104" /><line x1="60" y1="60" x2="85" y2="104" />
        <circle cx="115" cy="16" r="12" />
        <g className="lca"><circle cx="60" cy="60" r="12" /></g>
        <circle cx="170" cy="60" r="12" />
        <g className="deep"><circle cx="35" cy="104" r="12" /><circle cx="85" cy="104" r="12" /></g>
      </svg>
      <div className="note">the deepest leaves share one ancestor; that ancestor is the answer</div>
    </figure>
  )
}
