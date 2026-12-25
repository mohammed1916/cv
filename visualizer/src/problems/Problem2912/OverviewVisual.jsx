export default function OverviewVisual() {
  const grid = ['. . # .', '. . . .', '. # . .', '. . . D']
  return (
    <div className="ov2912" role="img" aria-label="Count routes from the start to the goal using exactly k allowed moves, avoiding obstacles">
      <style>{`
        .ov2912 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2912 .g { display: grid; grid-template-columns: repeat(4, 30px); gap: 4px; }
        .ov2912 .c { height: 30px; display: grid; place-items: center; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov2912 .wall { background: #334155; color: #fff; }
        .ov2912 .dest { color: var(--primary); font-weight: 700; border-color: var(--primary); }
        .ov2912 .hop { animation: ov2912-hop 4s steps(4, end) infinite; }
        .ov2912 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2912-hop { 0% { background: var(--surface2) } 25% { background: color-mix(in srgb, var(--primary) 30%, transparent) } 50%, 100% { background: var(--surface2) } }
        @media (prefers-reduced-motion: reduce) { .ov2912 * { animation: none !important } }
      `}</style>
      <div className="g">
        {grid.map((row, r) => row.split(' ').map((ch, c) => (
          <div key={`${r}-${c}`} className={`c ${ch === '#' ? 'wall' : ''} ${ch === 'D' ? 'dest' : ''} ${r === 0 && c === 0 ? 'hop' : ''}`}>{ch === '.' ? '' : ch}</div>
        )))}
      </div>
      <div className="info">exactly k moves, obstacles block, count the routes</div>
    </div>
  )
}
