export default function OverviewVisual() {
  return (
    <div className="ov1420" role="img" aria-label="An array is built value by value; each new maximum found by a search counts toward the target number of comparisons">
      <style>{`
        .ov1420 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1420 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1420 .max { fill: var(--primary); opacity: .6; animation: ov1420-max 4s ease-in-out infinite; }
        .ov1420 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1420 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1420-max { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1420 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[2,5,3,7,4].map((v,i) => <g key={i}><rect className={[1,3].includes(i)?'max':'c'} x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Count how many times a new maximum appears; match the target exactly.</text>
      </svg>
    </div>
  )
}
