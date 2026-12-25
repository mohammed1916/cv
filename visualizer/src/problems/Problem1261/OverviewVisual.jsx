export default function OverviewVisual() {
  return (
    <figure className="ov1261" aria-label="Recover the values of a tree whose nodes were all set to -1, then check whether a target is present">
      <style>{`
        .ov1261 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1261 svg { width: 220px; height: 120px; overflow: visible; }
        .ov1261 line { stroke: var(--border); stroke-width: 2; }
        .ov1261 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1261 .unk circle { animation: ov1261-fix 3.6s ease-in-out infinite; }
        .ov1261 .unk circle:nth-of-type(2) { animation-delay: .8s; }
        @keyframes ov1261-fix { 0%, 100% { stroke: var(--border) } 50% { stroke: var(--primary) } }
        .ov1261 text { font-size: 9px; fill: var(--text); text-anchor: middle; dominant-baseline: middle; }
        .ov1261 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1261 .unk circle { animation: none } }
      `}</style>
      <svg viewBox="0 0 220 120" role="img" aria-label="tree whose values are unknown">
        <line x1="110" y1="16" x2="55" y2="60" /><line x1="110" y1="16" x2="165" y2="60" />
        <line x1="55" y1="60" x2="30" y2="104" /><line x1="55" y1="60" x2="80" y2="104" />
        <g className="unk"><circle cx="110" cy="16" r="11" /><text x="110" y="16">-1</text></g>
        <g className="unk"><circle cx="55" cy="60" r="11" /><text x="55" y="60">-1</text></g>
        <circle cx="165" cy="60" r="11" /><text x="165" y="60">-1</text>
        <circle cx="30" cy="104" r="11" /><text x="30" y="104">-1</text>
        <circle cx="80" cy="104" r="11" /><text x="80" y="104">-1</text>
      </svg>
      <div className="note">the root becomes 0; a left child is 2x+1 and a right child is 2x+2 of its parent's value x</div>
    </figure>
  )
}
