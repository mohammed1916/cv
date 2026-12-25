export default function OverviewVisual() {
  const grid = [
    [1, 1, 1, 1],
    [1, 0, 0, 1],
    [1, 1, 0, 1],
    [1, 1, 1, 1],
  ]
  return (
    <figure className="ov1254" aria-label="Count islands of land that never touch the border of the grid">
      <style>{`
        .ov1254 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1254 .grid { display: grid; grid-template-columns: repeat(4, 26px); gap: 2px; }
        .ov1254 .c { height: 26px; border-radius: 3px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1254 .land { background: var(--border); }
        .ov1254 .inner { background: var(--primary); animation: ov1254-pulse 3.6s ease-in-out infinite; }
        @keyframes ov1254-pulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1254 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1254 .inner { animation: none } }
      `}</style>
      <div className="grid">{grid.flatMap((row, r) => row.map((v, c) => {
        const border = r === 0 || c === 0 || r === 3 || c === 3
        const land = v === 0
        const inner = land && !border
        return <span key={`${r}${c}`} className={`c${land ? ' land' : ''}${inner ? ' inner' : ''}`} />
      }))}</div>
      <div className="note">0 cells are land; an island that reaches the edge of the grid is not counted</div>
    </figure>
  )
}
