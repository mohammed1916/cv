export default function OverviewVisual() {
  return (
    <div className="ov1276" role="img" aria-label="Two burger types each need some tomato slices and cheese slices, and the totals must match exactly">
      <style>{`
        .ov1276 svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
        .ov1276 .pile { fill: var(--primary); opacity: .6; }
        .ov1276 .tot { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; }
        .ov1276 .grow { animation: ov1276-grow 4s ease-in-out infinite; transform-origin: 0 0; }
        .ov1276 text { fill: var(--text); font-size: 11px; }
        .ov1276 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1276-grow { 0%,100% { transform: scaleX(.6); } 50% { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1276 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 140">
        <text x="10" y="26">Tomato</text>
        <rect className="tot" x="80" y="14" width="220" height="16" rx="3" />
        <rect className="pile grow" x="80" y="14" width="220" height="16" rx="3" />
        <text x="10" y="64">Cheese</text>
        <rect className="tot" x="80" y="52" width="220" height="16" rx="3" />
        <rect className="pile grow" x="80" y="52" width="160" height="16" rx="3" />
        <text x="10" y="104">Big</text><text x="60" y="104">Small</text>
        <text className="cap" x="10" y="128">Find counts of each burger type that use both totals exactly.</text>
      </svg>
    </div>
  )
}
