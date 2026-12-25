export default function OverviewVisual() {
  return (
    <div className="ov1416" role="img" aria-label="A digit string is cut into numbers, each at most k and with no leading zero; the ways to cut are counted">
      <style>{`
        .ov1416 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1416 .d { fill: var(--surface2); stroke: var(--border); }
        .ov1416 .cut { stroke: var(--primary); stroke-width: 2.5; animation: ov1416-cut 5s steps(1) infinite; }
        .ov1416 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1416 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1416-cut { 0%,100% { opacity: .2; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1416 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'1317'.split('').map((d,i) => <g key={i}><rect className="d" x={14+i*40} y="22" width="32" height="30" rx="4" /><text x={30+i*40} y="37">{d}</text></g>)}
        <line className="cut" x1="58" y1="14" x2="58" y2="60" />
        <line className="cut" x1="138" y1="14" x2="138" y2="60" style={{animationDelay:'1s'}} />
        <text className="cap" x="14" y="88">Count the cuts: every piece must be at most k, with no leading zero.</text>
      </svg>
    </div>
  )
}
