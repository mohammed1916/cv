export default function OverviewVisual() {
  return (
    <div className="ov1390" role="img" aria-label="For each number, its divisors are listed; only numbers with exactly four divisors contribute their sum">
      <style>{`
        .ov1390 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1390 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1390 .yes { fill: var(--primary); opacity: .6; animation: ov1390-y 4s ease-in-out infinite; }
        .ov1390 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1390 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1390-y { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1390 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[[6,'1 2 3 6'],[8,'1 2 4 8'],[9,'1 3 9']].map(([n,d],i) => <g key={n}><rect className={i<2?'yes':'c'} x={14+i*104} y="18" width="96" height="60" rx="6" /><text x={62+i*104} y="34">{n}</text><text x={62+i*104} y="58">{d}</text></g>)}
        <text className="cap" x="14" y="100">Only numbers with exactly four divisors add to the total.</text>
      </svg>
    </div>
  )
}
