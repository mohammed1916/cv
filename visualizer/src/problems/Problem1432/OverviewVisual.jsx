export default function OverviewVisual() {
  return (
    <div className="ov1432" role="img" aria-label="A number has one digit swapped for 9 in one version and for 1 or 0 in another; the two results are subtracted">
      <style>{`
        .ov1432 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1432 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1432 .big { fill: var(--primary); opacity: .6; animation: ov1432-big 4s ease-in-out infinite; }
        .ov1432 .small { fill: var(--text-dim); opacity: .4; animation: ov1432-small 4s ease-in-out infinite; }
        .ov1432 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1432 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1432-big { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @keyframes ov1432-small { 0%,100% { opacity: 1; } 50% { opacity: .3; } }
        @media (prefers-reduced-motion: reduce) { .ov1432 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {'1921'.split('').map((d,i) => <g key={i}><rect className="c" x={14+i*44} y="14" width="36" height="28" rx="4" /><text x={32+i*44} y="28">{d}</text></g>)}
        <text className="cap" x="14" y="60">Max: swap one digit for 9.   Min: swap one digit for 1 or 0.</text>
        <rect className="big" x="14" y="72" width="130" height="24" rx="4" />
        <rect className="small" x="170" y="72" width="130" height="24" rx="4" />
        <text x="79" y="84">largest result</text><text x="235" y="84">smallest result</text>
        <text className="cap" x="14" y="120">Report the difference between these two results.</text>
      </svg>
    </div>
  )
}
