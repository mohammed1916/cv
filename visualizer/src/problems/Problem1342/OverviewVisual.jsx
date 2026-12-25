export default function OverviewVisual() {
  return (
    <div className="ov1342" role="img" aria-label="A number is reduced to zero: halve when even, subtract one when odd, counting each step">
      <style>{`
        .ov1342 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1342 .n { fill: var(--surface2); stroke: var(--border); }
        .ov1342 .cur { fill: var(--primary); animation: ov1342-step 5s steps(1) infinite; }
        .ov1342 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1342 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1342-step { 0%,100% { transform: translateX(0); } 25% { transform: translateX(60px); } 50% { transform: translateX(120px); } 75% { transform: translateX(180px); } }
        @media (prefers-reduced-motion: reduce) { .ov1342 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[14,7,6,3,2,1].map((v,i) => <g key={i}><rect className={i===0?'cur':'n'} x={14+i*56} y="20" width="46" height="34" rx="6" /><text x={37+i*56} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="90">Even: halve. Odd: subtract one. Count the steps to zero.</text>
      </svg>
    </div>
  )
}
