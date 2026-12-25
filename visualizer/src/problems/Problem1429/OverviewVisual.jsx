export default function OverviewVisual() {
  return (
    <div className="ov1429" role="img" aria-label="Numbers are added to a queue; the first number that has appeared exactly once is shown as the answer">
      <style>{`
        .ov1429 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1429 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1429 .first { fill: var(--primary); opacity: .6; animation: ov1429-first 4s ease-in-out infinite; }
        .ov1429 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1429 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1429-first { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1429 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[2,3,2,5].map((v,i) => <g key={i}><rect className={i===1?'first':'c'} x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Add numbers in order; ask for the first one seen exactly once.</text>
      </svg>
    </div>
  )
}
