export default function OverviewVisual() {
  const grid = [[0, 0, 1], [1, 0, 0], [0, 0, 0]]
  const path = new Set(['0,0', '0,1', '1,1', '2,1', '2,2'])
  return (
    <figure className="ov1210" aria-label="Move a snake of two cells from the top-left to the bottom-right, using rotations, with the fewest moves">
      <style>{`
        .ov1210 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1210 .grid { display: grid; grid-template-columns: repeat(3, 34px); gap: 3px; }
        .ov1210 .c { height: 30px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1210 .wall { background: repeating-linear-gradient(45deg, var(--border) 0 4px, transparent 4px 8px); }
        .ov1210 .path { border-color: var(--primary); animation: ov1210-step 4s steps(4) infinite; }
        .ov1210 .path.b { animation-delay: 1s; }
        @keyframes ov1210-step { 0%, 100% { background: var(--surface2) } 50% { background: var(--primary) } }
        .ov1210 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1210 .path { animation: none } }
      `}</style>
      <div className="grid">{grid.flatMap((row, r) => row.map((v, c) => (
        <span key={`${r}${c}`} className={`c${v ? ' wall' : ''}${path.has(`${r},${c}`) ? ' path' : ''}${r === 1 && c === 1 ? ' b' : ''}`} />
      )))}</div>
      <div className="note">the snake moves one step at a time, may rotate in place when the space is free, and must end horizontal or vertical</div>
    </figure>
  )
}
