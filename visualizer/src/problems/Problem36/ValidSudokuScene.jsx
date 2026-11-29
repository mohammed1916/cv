// Unique scene for Problem 36: the 9x9 board with the current row, column and box, the cells already
// recorded, and the partner cell of any duplicate. Each cell also carries its text, so colour is not the only cue.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ValidSudokuScene({ run, step }) {
  const board = run.input
  const current = step.pos !== null && step.pos < 81 ? step.pos : null
  const cr = current === null ? null : Math.floor(current / 9)
  const cc = current === null ? null : current % 9
  const conflictCells = step.conflict ? [[step.r, step.c], step.conflict.with] : []
  const isConflict = (r, c) => conflictCells.some(([rr, cc2]) => rr === r && cc2 === c)
  const digitsOf = (units, index) => units[index].length ? units[index].join(' ') : 'none yet'
  return <div className="vsd-scene">
    <div className="vsd-board" role="table" aria-label="Sudoku board">
      {board.map((row, r) => <div key={r} className="vsd-row" role="row">
        {row.map((cell, c) => {
          const box = 3 * Math.floor(r / 3) + Math.floor(c / 3)
          const visited = current !== null && 9 * r + c < current
          const classes = ['vsd-cell']
          if (c % 3 === 2 && c < 8) classes.push('vsd-cell--edge-right')
          if (r % 3 === 2 && r < 8) classes.push('vsd-cell--edge-bottom')
          if (current !== null && (r === cr || c === cc || box === step.box)) classes.push('vsd-cell--unit')
          if (visited && cell !== '.') classes.push('vsd-cell--recorded')
          if (current !== null && r === cr && c === cc) classes.push('vsd-cell--current')
          if (isConflict(r, c)) classes.push('vsd-cell--conflict')
          return <span key={c} role="cell" className={classes.join(' ')} aria-label={`row ${r + 1}, column ${c + 1}, ${cell === '.' ? 'empty' : cell}`}>{cell}</span>
        })}
      </div>)}
    </div>
    <dl className="vsd-units">
      <div><dt>Row {current === null ? '-' : cr + 1}</dt><dd>{current === null ? '-' : digitsOf(step.rowDigits, cr)}</dd></div>
      <div><dt>Column {current === null ? '-' : cc + 1}</dt><dd>{current === null ? '-' : digitsOf(step.colDigits, cc)}</dd></div>
      <div><dt>Box {current === null ? '-' : step.box + 1}</dt><dd>{current === null ? '-' : digitsOf(step.boxDigits, step.box)}</dd></div>
    </dl>
    <p className="vsd-status">
      {step.phase === 'duplicate' ? 'Duplicate: the highlighted pair shares a unit.' : `Recorded cells: ${step.filled}.`}
    </p>
    <style>{`
      .vsd-scene{display:flex;flex-direction:column;gap:10px}
      .vsd-board{display:inline-flex;flex-direction:column;align-self:center;border:2px solid #374151;background:#fff;color:#0f172a;}
      .vsd-row{display:flex}
      .vsd-cell{display:flex;align-items:center;justify-content:center;width:30px;height:30px;box-sizing:border-box;border:1px solid #d1d5db;font-size:13px;font-weight:600;color:#111827;background:#fff}
      .vsd-cell--edge-right{border-right:2px solid #374151}
      .vsd-cell--edge-bottom{border-bottom:2px solid #374151}
      .vsd-cell--unit{background:#eff6ff;color:#0f172a;}
      .vsd-cell--recorded{background:#e0f2fe;color:#0f172a;}
      .vsd-cell--current{background:#fbbf24;outline:2px solid #b45309;z-index:1;color:#0f172a;}
      .vsd-cell--conflict{background:#fecaca;color:#991b1b;outline:2px solid #dc2626}
      .vsd-units{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;margin:0;font-size:12px}
      .vsd-units div{padding:6px;border:1px solid var(--border,#d1d5db);border-radius:6px}
      .vsd-units dt{font-weight:700}
      .vsd-units dd{margin:2px 0 0;color:var(--text-muted,#4b5563)}
      .vsd-status{margin:0;font-size:12px;color:var(--text-muted,#4b5563)}
    `}</style>
  </div>
}
