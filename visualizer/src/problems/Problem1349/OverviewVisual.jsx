export default function OverviewVisual() {
  return (
    <div className="ov1349" role="img" aria-label="Seats in a grid; a student cannot sit beside or diagonally in front of an occupied seat">
      <style>{`
        .ov1349 svg { width: 100%; max-width: 360px; height: auto; display: block; margin: 0 auto; }
        .ov1349 .s { fill: var(--surface2); stroke: var(--border); }
        .ov1349 .taken { fill: var(--primary); animation: ov1349-blink 4s steps(1) infinite; }
        .ov1349 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1349-blink { 0%,100% { opacity: .9; } 50% { opacity: .4; } }
        @media (prefers-reduced-motion: reduce) { .ov1349 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[0,1,2,3].flatMap(r => [0,1,2,3].map(c => <rect key={r+'-'+c} className={(r+c)%3===0?'taken':'s'} x={14+c*54} y={10+r*32} width="46" height="26" rx="5" />))}
        <text className="cap" x="14" y="146">Seat students so no two can see each other's paper.</text>
      </svg>
    </div>
  )
}
