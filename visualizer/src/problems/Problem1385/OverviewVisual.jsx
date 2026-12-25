export default function OverviewVisual() {
  return (
    <div className="ov1385" role="img" aria-label="Values from one list are checked against each value in a second list; those with no close match within the distance are counted">
      <style>{`
        .ov1385 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1385 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1385 .far { fill: var(--primary); opacity: .5; animation: ov1385-far 4s ease-in-out infinite; }
        .ov1385 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1385 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1385-far { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1385 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {[4,5,8,10].map((v,i) => <g key={i}><rect className={v>=8?'far':'c'} x={14+i*60} y="16" width="46" height="28" rx="4" /><text x={37+i*60} y="30">{v}</text></g>)}
        {[2,7].map((v,i) => <g key={i}><rect className="c" x={44+i*120} y="70" width="46" height="28" rx="4" /><text x={67+i*120} y="84">{v}</text></g>)}
        <text className="cap" x="14" y="112">Count values with no partner within distance d.</text>
      </svg>
    </div>
  )
}
