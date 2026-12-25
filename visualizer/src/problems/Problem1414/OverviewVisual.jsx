export default function OverviewVisual() {
  return (
    <div className="ov1414" role="img" aria-label="Fibonacci numbers are picked greedily from largest to smallest to make a target sum">
      <style>{`
        .ov1414 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1414 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1414 .take { fill: var(--primary); opacity: .6; animation: ov1414-take 5s steps(1) infinite; }
        .ov1414 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1414 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1414-take { 0%,100% { opacity: .2; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1414 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,2,3,5,8,13,21].map((v,i) => <g key={v}><rect className={i>=4 ? 'take':'c'} x={12+i*44} y="20" width="38" height="34" rx="5" /><text x={31+i*44} y="37">{v}</text></g>)}
        <text className="cap" x="12" y="86">Target k: take the largest Fibonacci numbers that fit, then repeat.</text>
      </svg>
    </div>
  )
}
