export default function OverviewVisual() {
  return (
    <div className="ov1460" role="img" aria-label="An array is rebuilt from another by reversing pieces; a reversal copies the chosen run to the front">
      <style>{`
        .ov1460 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1460 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1460 .rev { fill: var(--primary); opacity: .5; animation: ov1460-flip 5s ease-in-out infinite; }
        .ov1460 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1460 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1460-flip { 0%,100% { transform: scaleX(1); } 50% { transform: scaleX(-1); } }
        @media (prefers-reduced-motion: reduce) { .ov1460 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,2,3,4].map((v,i) => <g key={i}><rect className="c" x={14+i*60} y="18" width="46" height="30" rx="5" /><text x={37+i*60} y="33">{v}</text></g>)}
        <rect className="rev" x="14" y="18" width="106" height="30" rx="5" />
        <text className="cap" x="14" y="82">Can reversals of pieces turn the first list into the second?</text>
      </svg>
    </div>
  )
}
