export default function OverviewVisual() {
  return (
    <div className="ov1333" role="img" aria-label="Restaurants pass filters for vegan, price and distance, then are sorted by rating">
      <style>{`
        .ov1333 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1333 .card { fill: var(--surface2); stroke: var(--border); }
        .ov1333 .ok { stroke: var(--primary); stroke-width: 2; }
        .ov1333 .gate { stroke: var(--text-dim); stroke-dasharray: 4 3; }
        .ov1333 .card-in { animation: ov1333-pass 4.5s ease-in-out infinite; }
        .ov1333 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1333 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1333-pass { 0%,100% { transform: translateX(0); } 50% { transform: translateX(40px); } }
        @media (prefers-reduced-motion: reduce) { .ov1333 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 140">
        <line className="gate" x1="170" y1="10" x2="170" y2="100" />
        {[0,1,2].map(i => <g key={i} className="card-in" style={{animationDelay:`${i*.3}s`}}><rect className="card ok" x="14" y={14+i*30} width="130" height="22" rx="5" /><text x="22" y={25+i*30}>place {i+1}</text></g>)}
        <text className="cap" x="14" y="124">Filter first (vegan, price, distance), then sort by rating.</text>
      </svg>
    </div>
  )
}
