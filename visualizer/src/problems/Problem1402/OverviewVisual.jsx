export default function OverviewVisual() {
  return (
    <div className="ov1402" role="img" aria-label="Dishes with satisfaction values are sorted, and each dish adds its value times its cooking position">
      <style>{`
        .ov1402 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1402 .d { fill: var(--surface2); stroke: var(--border); }
        .ov1402 .run { fill: var(--primary); opacity: .55; animation: ov1402-run 5s steps(1) infinite; }
        .ov1402 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1402 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1402-run { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1402 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[-1,-8,2,-4].map((v,i) => <g key={i}><rect className={i<3?'run':'d'} x={14+i*76} y="20" width="60" height="34" rx="5" /><text x={44+i*76} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="82">Adding a dish later multiplies its value by a bigger position.</text>
        <text className="cap" x="14" y="100">Choose an order that maximises the total.</text>
      </svg>
    </div>
  )
}
