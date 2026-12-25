export default function OverviewVisual() {
  return (
    <div className="ov1409" role="img" aria-label="Queries pick a value from a list and move it to the front, reporting its position before the move">
      <style>{`
        .ov1409 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1409 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1409 .q { fill: var(--primary); animation: ov1409-front 5s ease-in-out infinite; }
        .ov1409 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1409 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1409-front { 0%,100% { transform: translateX(0); } 50% { transform: translateX(-96px); } }
        @media (prefers-reduced-motion: reduce) { .ov1409 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,2,3,4].map((v,i) => <g key={v}><rect className="c" x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <g className="q"><rect x="194" y="20" width="46" height="34" rx="5" /><text x="217" y="37">3</text></g>
        <text className="cap" x="14" y="86">Report where the queried value sits, then move it to the front.</text>
      </svg>
    </div>
  )
}
