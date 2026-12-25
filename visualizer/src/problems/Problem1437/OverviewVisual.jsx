export default function OverviewVisual() {
  return (
    <div className="ov1437" role="img" aria-label="A binary array with ones spaced out; each pair of neighbouring ones must have at least k zeros between them">
      <style>{`
        .ov1437 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1437 .z { fill: var(--surface2); stroke: var(--border); }
        .ov1437 .o { fill: var(--primary); animation: ov1437-o 4s ease-in-out infinite; }
        .ov1437 .gap { stroke: var(--text-dim); stroke-dasharray: 3 3; }
        .ov1437 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1437 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1437-o { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1437 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,0,0,0,1,0,1].map((b,i) => <g key={i}><rect className={b?'o':'z'} x={14+i*42} y="20" width="34" height="34" rx="5" /><text x={31+i*42} y="37">{b}</text></g>)}
        <text className="cap" x="14" y="88">Between each pair of ones, at least k zeros must sit.</text>
      </svg>
    </div>
  )
}
