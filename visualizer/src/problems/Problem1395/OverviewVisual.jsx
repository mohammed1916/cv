export default function OverviewVisual() {
  return (
    <div className="ov1395" role="img" aria-label="Soldiers in a row; a triple is valid when the middle rating sits strictly between the outer two in one direction">
      <style>{`
        .ov1395 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1395 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1395 .tri { fill: var(--primary); opacity: .4; animation: ov1395-tri 4.5s ease-in-out infinite; }
        .ov1395 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1395 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1395-tri { 0%,100% { opacity: .15; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1395 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[2,5,3,8,6].map((v,i) => <g key={i}><rect className={i>=0&&i<=2?'tri':'c'} x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="88">Count increasing or decreasing triples of soldiers.</text>
      </svg>
    </div>
  )
}
