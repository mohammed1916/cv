export default function OverviewVisual() {
  return (
    <div className="ov1375" role="img" aria-label="A row of bulbs flipped one at a time; the moment all flipped bulbs form a block from the left is counted">
      <style>{`
        .ov1375 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1375 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1375 .on { fill: var(--primary); animation: ov1375-on 6s steps(1) infinite; }
        .ov1375 .cap { fill: var(--text-dim); font-size: 10px; }
        .ov1375 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        @keyframes ov1375-on { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1375 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,2,3,4,5].map((n,i) => <g key={i}><rect className={i<3?'on':'b'} x={14+i*56} y="20" width="44" height="34" rx="6" /><text x={36+i*56} y="70">{n}</text></g>)}
        <text className="cap" x="14" y="98">Count moments when the lit bulbs are exactly the first few.</text>
      </svg>
    </div>
  )
}
