export default function OverviewVisual() {
  return (
    <div className="ov1356" role="img" aria-label="Numbers are sorted by the count of one-bits in their binary form, ties broken by value">
      <style>{`
        .ov1356 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1356 .n { fill: var(--surface2); stroke: var(--border); }
        .ov1356 .one { fill: var(--primary); animation: ov1356-glow 3.5s ease-in-out infinite; }
        .ov1356 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1356 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1356-glow { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1356 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {['1011','100','111','1'].map((b,i) => <g key={i}><rect className="n" x={14+i*76} y="20" width="66" height="30" rx="5" /><text x={47+i*76} y="35">{b}</text>{[...b].map((d,j) => d==='1' ? <rect key={j} className="one" x={20+i*76+j*4} y="56" width="3" height="8" /> : null)}</g>)}
        <text className="cap" x="14" y="98">Sort by number of 1-bits; equal counts sort by value.</text>
      </svg>
    </div>
  )
}
