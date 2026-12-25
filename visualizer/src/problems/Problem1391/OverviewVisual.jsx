export default function OverviewVisual() {
  return (
    <div className="ov1391" role="img" aria-label="Street tiles with openings on sides; a path must connect the start tile to the end tile through matching openings">
      <style>{`
        .ov1391 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1391 .t { fill: var(--surface2); stroke: var(--border); }
        .ov1391 .road { stroke: var(--primary); stroke-width: 4; stroke-linecap: round; fill: none; stroke-dasharray: 120; stroke-dashoffset: 120; animation: ov1391-draw 5s ease-in-out infinite; }
        .ov1391 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1391-draw { 0% { stroke-dashoffset: 120; } 70%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1391 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        {[0,1,2].flatMap(r => [0,1,2].map(c => <rect key={r+'-'+c} className="t" x={12+c*72} y={10+r*52} width="62" height="44" rx="6" />))}
        <path className="road" d="M43 32 L115 32 L115 84 L187 84 L187 136" />
        <text className="cap" x="12" y="164">Roads must line up at each shared edge.</text>
      </svg>
    </div>
  )
}
