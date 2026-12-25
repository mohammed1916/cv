export default function OverviewVisual() {
  return (
    <div className="ov1292" role="img" aria-label="A square window grows over a grid of values and is kept while its sum stays under the threshold">
      <style>{`
        .ov1292 svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
        .ov1292 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1292 .win { fill: var(--primary); opacity: .25; stroke: var(--primary); stroke-width: 2; animation: ov1292-grow 5s steps(1) infinite; }
        .ov1292 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1292-grow { 0% { transform: scale(1); } 33% { transform: scale(2); } 66% { transform: scale(3); } 100% { transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1292 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 180">
        {[0,1,2,3,4].flatMap(r => [0,1,2,3,4].map(c => <rect key={r+'-'+c} className="c" x={14+c*42} y={10+r*32} width="38" height="28" rx="3" />))}
        <rect className="win" x="14" y="10" width="38" height="28" rx="3" />
        <text className="cap" x="14" y="172">Grow a square while its total stays within the limit.</text>
      </svg>
    </div>
  )
}
