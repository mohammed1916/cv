export default function OverviewVisual() {
  const grid = [[1, 0, 0], [1, 1, 0], [0, 0, 1]]
  return (
    <figure className="ov1267" aria-label="Count servers that share a row or column with another server">
      <style>{`
        .ov1267 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1267 .grid { display: grid; grid-template-columns: repeat(3, 32px); gap: 4px; }
        .ov1267 .c { height: 32px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 13px; }
        .ov1267 .srv { background: var(--primary); color: var(--surface2); animation: ov1267-glow 3.6s ease-in-out infinite; }
        .ov1267 .lone { opacity: .35; }
        @keyframes ov1267-glow { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1267 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1267 .srv { animation: none } }
      `}</style>
      <div className="grid">{grid.flatMap((row, r) => row.map((v, c) => {
        const rowCount = row.filter(x => x === 1).length
        const colCount = grid.filter(rr => rr[c] === 1).length
        const counted = v === 1 && (rowCount > 1 || colCount > 1)
        return <span key={`${r}${c}`} className={`c${v === 1 ? (counted ? ' srv' : ' lone') : ''}`}>{v === 1 ? 'S' : ''}</span>
      }))}</div>
      <div className="note">highlighted servers have a neighbour in their row or column; the lone one is not counted</div>
    </figure>
  )
}
