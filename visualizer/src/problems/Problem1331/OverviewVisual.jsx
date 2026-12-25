export default function OverviewVisual() {
  return (
    <div className="ov1331" role="img" aria-label="Values are replaced by their rank, where equal values share a rank and ranks start from one">
      <style>{`
        .ov1331 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1331 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1331 .r { fill: var(--primary); animation: ov1331-in 4s ease-in-out infinite; opacity: .3; }
        .ov1331 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1331 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1331-in { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1331 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {[40,10,20,10,30].map((v,i) => <g key={i}><rect className="c" x={14+i*60} y="14" width="50" height="28" rx="4" /><text x={39+i*60} y="28">{v}</text></g>)}
        {[3,1,2,1,4].map((v,i) => <g key={'r'+i}><rect className="r" x={14+i*60} y="60" width="50" height="28" rx="4" style={{animationDelay:`${i*.2}s`}} /><text x={39+i*60} y="74">{v}</text></g>)}
        <text className="cap" x="14" y="110">Equal values share a rank; the next value gets the next rank.</text>
      </svg>
    </div>
  )
}
