export default function OverviewVisual() {
  return (
    <div className="ov1346" role="img" aria-label="For each value, look for a partner that is exactly double it in the array">
      <style>{`
        .ov1346 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1346 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1346 .hit { fill: var(--primary); animation: ov1346-hit 3.5s ease-in-out infinite; }
        .ov1346 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1346 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1346-hit { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1346 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[3,6,1,9,4].map((v,i) => <g key={i}><rect className={v===3||v===6?'hit':'c'} x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="88">Is there a pair where one value is exactly twice the other?</text>
      </svg>
    </div>
  )
}
