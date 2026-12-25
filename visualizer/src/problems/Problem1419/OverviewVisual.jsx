export default function OverviewVisual() {
  return (
    <div className="ov1419" role="img" aria-label="Letters of a croak sequence are read; a frog's sounds must start and finish in order, and the fewest frogs are counted">
      <style>{`
        .ov1419 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1419 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1419 .now { fill: var(--primary); animation: ov1419-now 5s steps(1) infinite; }
        .ov1419 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1419 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1419-now { 0%,100% { transform: translateX(0); } 50% { transform: translateX(96px); } }
        @media (prefers-reduced-motion: reduce) { .ov1419 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'croakcroak'.split('').map((ch,i) => <g key={i}><rect className="c" x={12+i*29} y="20" width="25" height="30" rx="4" /><text x={24+i*29} y="35">{ch}</text></g>)}
        <rect className="now" x="12" y="20" width="25" height="30" rx="4" opacity=".4" />
        <text className="cap" x="12" y="88">Each frog says c, r, o, a, k in order. Count the frogs needed.</text>
      </svg>
    </div>
  )
}
