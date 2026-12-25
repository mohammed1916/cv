export default function OverviewVisual() {
  return (
    <div className="ov1451" role="img" aria-label="Words of a sentence are sorted by length while keeping their original order among equal lengths">
      <style>{`
        .ov1451 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1451 .w { fill: var(--surface2); stroke: var(--border); }
        .ov1451 .sorted { fill: var(--primary); opacity: .45; animation: ov1451-s 5s ease-in-out infinite; }
        .ov1451 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1451 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1451-s { 0%,100% { opacity: .3; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1451 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {['bb','aaa','c','dd'].map((w,i) => <g key={w}><rect className="w" x={14+i*76} y="18" width="68" height="28" rx="5" /><text x={48+i*76} y="32">{w}</text></g>)}
        {['c','bb','dd','aaa'].map((w,i) => <g key={'s'+w}><rect className="sorted" x={14+i*76} y="60" width="68" height="28" rx="5" style={{animationDelay:`${i*.2}s`}} /><text x={48+i*76} y="74">{w}</text></g>)}
        <text className="cap" x="14" y="110">Sort by length; equal lengths keep their order.</text>
      </svg>
    </div>
  )
}
