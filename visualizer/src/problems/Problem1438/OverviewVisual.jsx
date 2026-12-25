export default function OverviewVisual() {
  return (
    <div className="ov1438" role="img" aria-label="A window slides over numbers and grows while its largest and smallest values stay within the limit">
      <style>{`
        .ov1438 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1438 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1438 .win { fill: var(--primary); opacity: .2; stroke: var(--primary); stroke-width: 2.5; animation: ov1438-win 6s steps(4) infinite; }
        .ov1438 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1438 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1438-win { 0% { width: 60px; } 100% { width: 200px; } }
        @media (prefers-reduced-motion: reduce) { .ov1438 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[8,6,7,5,3,9].map((v,i) => <g key={i}><rect className="c" x={14+i*50} y="40" width="40" height="30" rx="5" /><text x={34+i*50} y="55">{v}</text></g>)}
        <rect className="win" x="10" y="32" width="120" height="46" rx="6" />
        <text className="cap" x="14" y="100">Longest run where max minus min stays within the limit.</text>
      </svg>
    </div>
  )
}
