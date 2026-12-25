export default function OverviewVisual() {
  return (
    <div className="ov1399" role="img" aria-label="Numbers are grouped by the sum of their digits; the largest group count is found">
      <style>{`
        .ov1399 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1399 .g { fill: var(--surface2); stroke: var(--border); }
        .ov1399 .big { fill: var(--primary); opacity: .55; animation: ov1399-grow 4s ease-in-out infinite; transform-origin: 0 100%; }
        .ov1399 text { fill: var(--text); font-size: 10px; text-anchor: middle; }
        .ov1399 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1399-grow { 0%,100% { transform: scaleY(.8); } 50% { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1399 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[[1,3],[2,5],[3,4],[4,2]].map(([s,c],i) => <g key={s}><rect className={c===5?'big':'g'} x={20+i*72} y={100-c*14} width="50" height={c*14} rx="4" /><text x={45+i*72} y="116">sum {s}</text></g>)}
        <text className="cap" x="14" y="16">Count how many numbers share each digit sum.</text>
      </svg>
    </div>
  )
}
