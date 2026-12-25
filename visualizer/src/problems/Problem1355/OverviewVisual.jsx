export default function OverviewVisual() {
  return (
    <div className="ov1355" role="img" aria-label="People are counted by how many friends they have in each activity; the most and least counts are reported">
      <style>{`
        .ov1355 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1355 .bar { fill: var(--primary); opacity: .4; }
        .ov1355 .hi { opacity: .9; animation: ov1355-pulse 3.5s ease-in-out infinite; }
        .ov1355 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1355 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1355-pulse { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1355 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[['Ann',4],['Ben',1],['Cy',4],['Dee',2]].map(([n,c],i) => <g key={n}><text x="14" y={24+i*24}>{n}</text><rect className={c===4||c===1?'bar hi':'bar'} x="60" y={16+i*24} width={c*50} height="16" rx="4" /></g>)}
        <text className="cap" x="14" y="122">Report people with the most and the fewest activities.</text>
      </svg>
    </div>
  )
}
