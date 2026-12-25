export default function OverviewVisual() {
  return (
    <div className="ov1383" role="img" aria-label="Engineers each have a speed and efficiency; a team of at most k is scored by the sum of speeds times its lowest efficiency">
      <style>{`
        .ov1383 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1383 .e { fill: var(--surface2); stroke: var(--border); }
        .ov1383 .in { fill: var(--primary); opacity: .6; animation: ov1383-in 5s ease-in-out infinite; }
        .ov1383 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1383 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1383-in { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1383 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[[5,4],[3,8],[6,2],[4,6]].map(([s,e],i) => <g key={i}><rect className={i<2?'in':'e'} x={14+i*74} y="20" width="66" height="44" rx="6" /><text x={47+i*74} y="34">s {s}</text><text x={47+i*74} y="52">e {e}</text></g>)}
        <text className="cap" x="14" y="100">Pick up to k people: total speed times the lowest efficiency.</text>
      </svg>
    </div>
  )
}
