export default function OverviewVisual() {
  return (
    <div className="ov1384" role="img" aria-label="Sales rows are grouped by year, and each year's total is shown as a bar that grows">
      <style>{`
        .ov1384 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1384 .bar { fill: var(--primary); opacity: .55; transform-origin: 0 100%; animation: ov1384-grow 4.5s ease-out infinite; }
        .ov1384 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        .ov1384 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1384-grow { 0%,100% { transform: scaleY(.5); } 50% { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1384 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[[2020,40],[2021,70],[2022,55]].map(([y,h],i) => <g key={y}><rect className="bar" x={40+i*90} y={110-h} width="60" height={h} rx="4" style={{animationDelay:`${i*.3}s`}} /><text x={70+i*90} y="124">{y}</text></g>)}
        <text className="cap" x="14" y="16">Total the sales for each year.</text>
      </svg>
    </div>
  )
}
