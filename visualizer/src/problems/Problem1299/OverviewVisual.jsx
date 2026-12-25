export default function OverviewVisual() {
  return (
    <div className="ov1299" role="img" aria-label="Each value is replaced by the largest value to its right; the last becomes minus one">
      <style>{`
        .ov1299 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1299 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1299 .new { fill: var(--primary); opacity: .6; animation: ov1299-swap 4s ease-in-out infinite; }
        .ov1299 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1299 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1299-swap { 0%,100% { opacity: .3; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1299 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[17,18,5,4,6,1].map((v,i) => <rect key={'a'+i} className="b" x={12+i*50} y="14" width="42" height="28" rx="4" />)}
        {[17,18,5,4,6,1].map((v,i) => <text key={'t'+i} x={33+i*50} y="28">{v}</text>)}
        {[18,6,6,6,1,-1].map((v,i) => <g key={'n'+i}><rect className="new" x={12+i*50} y="66" width="42" height="28" rx="4" /><text x={33+i*50} y="80">{v}</text></g>)}
        <text className="cap" x="12" y="118">Read from the right, keeping the running maximum.</text>
      </svg>
    </div>
  )
}
