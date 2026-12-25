export default function OverviewVisual() {
  return (
    <figure className="ov1257" aria-label="In a tree of regions, find the smallest region that contains both given regions">
      <style>{`
        .ov1257 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1257 svg { width: 230px; height: 120px; overflow: visible; }
        .ov1257 line { stroke: var(--border); stroke-width: 2; }
        .ov1257 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1257 .anc circle { stroke: var(--primary); fill: var(--primary); animation: ov1257-glow 3.6s ease-in-out infinite; }
        @keyframes ov1257-glow { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1257 text { font-size: 9px; fill: var(--text); text-anchor: middle; dominant-baseline: middle; }
        .ov1257 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1257 .anc circle { animation: none } }
      `}</style>
      <svg viewBox="0 0 230 120" role="img" aria-label="tree of regions with the lowest shared ancestor">
        <line x1="115" y1="16" x2="60" y2="60" /><line x1="115" y1="16" x2="170" y2="60" />
        <line x1="60" y1="60" x2="35" y2="104" /><line x1="60" y1="60" x2="85" y2="104" />
        <circle cx="115" cy="16" r="10" /><text x="115" y="16">R</text>
        <g className="anc"><circle cx="60" cy="60" r="10" /><text x="60" y="60">A</text></g>
        <circle cx="170" cy="60" r="10" /><text x="170" y="60">B</text>
        <circle cx="35" cy="104" r="10" /><text x="35" y="104">C</text>
        <circle cx="85" cy="104" r="10" /><text x="85" y="104">D</text>
      </svg>
      <div className="note">climb from each region until the paths meet; the first meeting region is the smallest shared one</div>
    </figure>
  )
}
