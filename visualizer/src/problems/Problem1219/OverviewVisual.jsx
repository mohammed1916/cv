export default function OverviewVisual() {
  const grid = [[0, 6, 0], [5, 8, 7], [0, 9, 0]]
  const path = new Set(['1,0', '1,1', '2,1'])
  return (
    <figure className="ov1219" aria-label="Collect gold on a walk through a grid that never revisits a cell, starting from any cell">
      <style>{`
        .ov1219 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1219 .grid { display: grid; grid-template-columns: repeat(3, 40px); gap: 4px; }
        .ov1219 .c { height: 36px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1219 .on { border-color: var(--primary); animation: ov1219-walk 4s steps(4) infinite; }
        .ov1219 .on.b { animation-delay: 1s; }
        .ov1219 .on.c { animation-delay: 2s; }
        @keyframes ov1219-walk { 0%, 100% { background: var(--surface2) } 50% { background: var(--primary); color: var(--surface2) } }
        .ov1219 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1219 .on { animation: none } }
      `}</style>
      <div className="grid">{grid.flatMap((row, r) => row.map((v, c) => (
        <span key={`${r}${c}`} className={`c${path.has(`${r},${c}`) ? ' on' : ''}${r === 2 && c === 1 ? ' c' : ''}${r === 1 && c === 1 ? ' b' : ''}`}>{v}</span>
      )))}</div>
      <div className="note">each cell can be used once; neighbours are up, down, left and right; the walk ends where it stops</div>
    </figure>
  )
}
