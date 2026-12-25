export default function OverviewVisual() {
  return (
    <div className="ov1296" role="img" aria-label="Numbers are taken in runs of consecutive values; each run must have the given group size">
      <style>{`
        .ov1296 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1296 .g { fill: var(--primary); opacity: .3; animation: ov1296-take 5s ease-in-out infinite; }
        .ov1296 .n { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1296 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1296-take { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1296 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="g" x="10" y="14" width="140" height="34" rx="6" />
        <rect className="g" x="160" y="14" width="150" height="34" rx="6" style={{animationDelay:'1s'}} />
        {[1,2,3,4,5,6,8,9].map((v,i) => <text key={i} className="n" x={28+i*36} y="32">{v}</text>)}
        <text className="cap" x="10" y="80">Each group is consecutive numbers of the given size.</text>
        <text className="cap" x="10" y="98">A gap in the numbers breaks a run, so some splits fail.</text>
      </svg>
    </div>
  )
}
