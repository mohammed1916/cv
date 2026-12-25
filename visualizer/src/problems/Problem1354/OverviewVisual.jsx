export default function OverviewVisual() {
  return (
    <div className="ov1354" role="img" aria-label="Working backwards, the largest value is replaced by the total minus itself, repeating until the start array remains">
      <style>{`
        .ov1354 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1354 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1354 .big { fill: var(--primary); opacity: .6; animation: ov1354-shrink 5s ease-in-out infinite; }
        .ov1354 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1354 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1354-shrink { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1354 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[9,3,5].map((v,i) => <g key={i}><rect className={i===0?'big':'b'} x={20+i*90} y="20" width="70" height="34" rx="6" /><text x={55+i*90} y="37">{v}</text></g>)}
        <text className="cap" x="20" y="84">Work backwards: replace the largest by the total minus itself.</text>
        <text className="cap" x="20" y="100">Stop when the array can be all ones.</text>
      </svg>
    </div>
  )
}
