export default function OverviewVisual() {
  const rows = 3
  const cols = 3
  const incs = [[0, 1], [1, 2]]
  return (
    <figure className="ov1252" aria-label="Apply row and column increments to a grid, then count the cells with odd values">
      <style>{`
        .ov1252 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1252 .grid { display: grid; grid-template-columns: repeat(${cols}, 30px); gap: 3px; }
        .ov1252 .c { height: 30px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1252 .odd { border-color: var(--primary); color: var(--primary); animation: ov1252-pulse 3.6s ease-in-out infinite; }
        @keyframes ov1252-pulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1252 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1252 .odd { animation: none } }
      `}</style>
      <div className="grid">{Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols); const c = i % cols
        const hits = incs.reduce((n, [ir, ic]) => n + (ir === r ? 1 : 0) + (ic === c ? 1 : 0), 0)
        return <span key={i} className={`c${hits % 2 ? ' odd' : ''}`}>{hits}</span>
      })}</div>
      <div className="note">each cell's value is the number of increments on its row plus its column; odd values are counted</div>
    </figure>
  )
}
