export default function OverviewVisual() {
  return (
    <div className="ov1417" role="img" aria-label="Letters and digits are placed alternately, with the larger group filling the even slots">
      <style>{`
        .ov1417 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1417 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1417 .L { fill: var(--primary); opacity: .55; }
        .ov1417 .D { fill: var(--text-dim); opacity: .35; }
        .ov1417 .slot { animation: ov1417-in 5s ease-in-out infinite; }
        .ov1417 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1417 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1417-in { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1417 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {['a','1','b','2','c','3'].map((ch,i) => <g key={i} className="slot" style={{animationDelay:`${i*.2}s`}}><rect className={/\d/.test(ch)?'D':'L'} x={14+i*50} y="20" width="40" height="34" rx="5" /><text x={34+i*50} y="37">{ch}</text></g>)}
        <text className="cap" x="14" y="86">Letters and digits alternate, or the answer is impossible.</text>
      </svg>
    </div>
  )
}
