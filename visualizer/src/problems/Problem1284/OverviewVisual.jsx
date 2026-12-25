export default function OverviewVisual() {
  return (
    <div className="ov1284" role="img" aria-label="Pressing a cell flips it and its neighbours; a grid of ones is turned to zeros">
      <style>{`
        .ov1284 svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
        .ov1284 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1284 .press { fill: var(--primary); animation: ov1284-press 4s steps(1) infinite; }
        .ov1284 .flip { fill: none; stroke: var(--primary); stroke-width: 2; animation: ov1284-ring 4s ease-out infinite; }
        .ov1284 text { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1284-press { 0%,100% { opacity: .9; } 50% { opacity: .2; } }
        @keyframes ov1284-ring { 0% { opacity: 1; transform: scale(.6); } 100% { opacity: 0; transform: scale(1.6); } }
        @media (prefers-reduced-motion: reduce) { .ov1284 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 180">
        {[0,1,2].flatMap(r => [0,1,2].map(c => <rect key={r+'-'+c} className={r===1&&c===1?'press':'c'} x={30+c*52} y={10+r*46} width="46" height="40" rx="5" />))}
        <circle className="flip" cx="110" cy="62" r="34" />
        <text x="30" y="172">Each press flips a cell and its four neighbours. Reach all zeros.</text>
      </svg>
    </div>
  )
}
