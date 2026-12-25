export default function OverviewVisual() {
  return (
    <div className="ov1295" role="img" aria-label="Numbers are checked by counting digits; the ones with an even digit count are highlighted">
      <style>{`
        .ov1295 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1295 .n { fill: var(--surface2); stroke: var(--border); }
        .ov1295 .even { fill: var(--primary); animation: ov1295-hi 4s ease-in-out infinite; }
        .ov1295 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1295 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1295-hi { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1295 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[12,345,2,6,7896,5].map((v, i) => <g key={i}><rect className={String(v).length%2===0?'even':'n'} x={10+i*50} y="20" width="44" height="34" rx="5" /><text x={32+i*50} y="37">{v}</text></g>)}
        <text className="cap" x="10" y="90">Count the digits of each number. Even digit counts are counted.</text>
      </svg>
    </div>
  )
}
