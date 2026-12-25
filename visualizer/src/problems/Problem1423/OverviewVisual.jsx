export default function OverviewVisual() {
  return (
    <div className="ov1423" role="img" aria-label="Cards in a row; k cards are taken from the two ends, and the best total is kept">
      <style>{`
        .ov1423 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1423 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1423 .take { fill: var(--primary); opacity: .6; animation: ov1423-take 5s steps(1) infinite; }
        .ov1423 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1423 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1423-take { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1423 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,6,3,8,2,9].map((v,i) => <g key={i}><rect className={i<2||i>=4?'take':'c'} x={14+i*50} y="20" width="42" height="34" rx="5" /><text x={35+i*50} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Take k cards, each from the left or the right end.</text>
      </svg>
    </div>
  )
}
