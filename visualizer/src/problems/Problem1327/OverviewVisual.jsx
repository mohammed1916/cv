export default function OverviewVisual() {
  return (
    <div className="ov1327" role="img" aria-label="Order rows are filtered by date range, then grouped by product and summed">
      <style>{`
        .ov1327 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1327 .row { fill: var(--surface2); stroke: var(--border); }
        .ov1327 .keep { fill: var(--primary); opacity: .45; animation: ov1327-keep 5s ease-in-out infinite; }
        .ov1327 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1327 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1327-keep { 0%,100% { opacity: .2; } 50% { opacity: .7; } }
        @media (prefers-reduced-motion: reduce) { .ov1327 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[0,1,2,3].map(i => <g key={i}><rect className={i%2===0?'keep':'row'} x="12" y={12+i*24} width="296" height="20" rx="4" /><text x="20" y={22+i*24}>order {i+1}</text></g>)}
        <text className="cap" x="12" y="116">Keep orders in the window, then total each product.</text>
      </svg>
    </div>
  )
}
