export default function OverviewVisual() {
  return (
    <div className="ov1322" role="img" aria-label="Ad events are counted into clicks and views for each ad; the click-through rate is shown per ad">
      <style>{`
        .ov1322 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1322 .row { fill: var(--surface2); stroke: var(--border); }
        .ov1322 .rate { fill: var(--primary); animation: ov1322-grow 4s ease-in-out infinite; transform-origin: 0 0; }
        .ov1322 text { fill: var(--text); font-size: 11px; dominant-baseline: middle; }
        .ov1322 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1322-grow { 0%,100% { transform: scaleX(.5); } 50% { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1322 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {['Ad A','Ad B','Ad C'].map((n,i) => <g key={n}><text x="14" y={30+i*30}>{n}</text><rect className="row" x="80" y={20+i*30} width="200" height="18" rx="4" /><rect className="rate" x="80" y={20+i*30} width={[160,90,40][i]} height="18" rx="4" style={{animationDelay:`${i*0.3}s`}} /></g>)}
        <text className="cap" x="14" y="118">Click rate: clicks divided by views, per ad.</text>
      </svg>
    </div>
  )
}
