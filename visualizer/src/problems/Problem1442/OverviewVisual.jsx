export default function OverviewVisual() {
  return (
    <div className="ov1442" role="img" aria-label="Prefix XOR values are compared for pairs of cut points; triples with equal range XORs are counted">
      <style>{`
        .ov1442 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1442 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1442 .span { fill: var(--primary); opacity: .3; animation: ov1442-span 5s ease-in-out infinite; }
        .ov1442 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1442 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1442-span { 0%,100% { transform: scaleX(.5); transform-origin: 14px 0; } 50% { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1442 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[2,3,1,6,5].map((v,i) => <g key={i}><rect className="c" x={14+i*60} y="30" width="46" height="30" rx="5" /><text x={37+i*60} y="45">{v}</text></g>)}
        <rect className="span" x="14" y="22" width="150" height="46" rx="6" />
        <text className="cap" x="14" y="96">Count index triples whose two range XOR values are equal.</text>
      </svg>
    </div>
  )
}
