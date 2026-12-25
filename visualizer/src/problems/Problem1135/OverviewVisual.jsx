export default function OverviewVisual() {
  return (
    <figure className="ov1135" aria-label="Pick the cheapest roads that still connect every city">
      <style>{`
        .ov1135 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1135 svg { width: 200px; height: 110px; overflow: visible; }
        .ov1135 line { stroke: var(--border); stroke-width: 3; }
        .ov1135 .kept { stroke: var(--primary); animation: ov1135-grow 4s ease-in-out infinite; }
        .ov1135 .kept.b { animation-delay: .8s; }
        @keyframes ov1135-grow { 0%, 100% { opacity: .3 } 50% { opacity: 1 } }
        .ov1135 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1135 text { font-size: 10px; fill: var(--text); text-anchor: middle; }
        .ov1135 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1135 .kept { animation: none } }
      `}</style>
      <svg viewBox="0 0 200 110" role="img" aria-label="three cities, two cheap roads kept">
        <line className="kept" x1="30" y1="30" x2="100" y2="80" />
        <line className="kept b" x1="100" y1="80" x2="170" y2="30" />
        <line x1="30" y1="30" x2="170" y2="30" />
        <circle cx="30" cy="30" r="12" /><circle cx="100" cy="80" r="12" /><circle cx="170" cy="30" r="12" />
      </svg>
      <div className="note">add roads from cheapest to priciest, skipping any that would close a loop</div>
    </figure>
  )
}
