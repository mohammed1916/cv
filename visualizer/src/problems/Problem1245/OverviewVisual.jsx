export default function OverviewVisual() {
  return (
    <figure className="ov1245" aria-label="Find the longest path in a tree by measuring from the farthest node twice">
      <style>{`
        .ov1245 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1245 svg { width: 230px; height: 120px; overflow: visible; }
        .ov1245 line { stroke: var(--border); stroke-width: 2; }
        .ov1245 .diam { stroke: var(--primary); stroke-width: 3; stroke-dasharray: 220; animation: ov1245-draw 4.2s ease-in-out infinite; }
        @keyframes ov1245-draw { 0%, 100% { stroke-dashoffset: 220 } 50% { stroke-dashoffset: 0 } }
        .ov1245 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1245 .end circle { stroke: var(--primary); }
        .ov1245 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1245 .diam { animation: none; stroke-dashoffset: 0 } }
      `}</style>
      <svg viewBox="0 0 230 120" role="img" aria-label="tree with its longest path highlighted">
        <line x1="115" y1="16" x2="60" y2="60" /><line x1="115" y1="16" x2="170" y2="60" />
        <line x1="60" y1="60" x2="30" y2="104" /><line x1="170" y1="60" x2="200" y2="104" />
        <line className="diam" x1="30" y1="104" x2="60" y2="60" /><line className="diam" x1="60" y1="60" x2="115" y2="16" /><line className="diam" x1="115" y1="16" x2="170" y2="60" /><line className="diam" x1="170" y1="60" x2="200" y2="104" />
        <circle cx="115" cy="16" r="10" /><circle cx="60" cy="60" r="10" /><circle cx="170" cy="60" r="10" />
        <g className="end"><circle cx="30" cy="104" r="10" /><circle cx="200" cy="104" r="10" /></g>
      </svg>
      <div className="note">from any node, the farthest node is one end; from that end, the farthest node gives the other end</div>
    </figure>
  )
}
