// Unique scene for Problem 37: the board as it stands at this step, the cell being filled, the digit under
// test, and the cell that blocked a rejected digit. Clues are marked in text as well as colour.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SudokuSolverScene({ run, step }) {
  const clues = run.input
  const cells = step.board.match(/.{9}/g) ?? []
  const focus = step.pos !== null && step.pos < 81 ? step.pos : null
  const fr = focus === null ? null : Math.floor(focus / 9)
  const fc = focus === null ? null : focus % 9
  const blocked = step.conflict ? step.conflict.with : null
  const box = focus === null ? null : 3 * Math.floor(fr / 3) + Math.floor(fc / 3)
  return <div className="sks-scene">
    <div className="sks-board" role="table" aria-label="Sudoku board during the search">
      {cells.map((line, r) => <div key={r} className="sks-row" role="row">
        {[...line].map((cell, c) => {
          const clue = clues[r][c] !== '.'
          const cellBox = 3 * Math.floor(r / 3) + Math.floor(c / 3)
          const classes = ['sks-cell']
          if (c % 3 === 2 && c < 8) classes.push('sks-cell--edge-right')
          if (r % 3 === 2 && r < 8) classes.push('sks-cell--edge-bottom')
          if (focus !== null && (r === fr || c === fc || cellBox === box)) classes.push('sks-cell--unit')
          if (clue) classes.push('sks-cell--clue')
          else if (cell !== '.') classes.push('sks-cell--guess')
          if (focus !== null && r === fr && c === fc) classes.push('sks-cell--focus')
          if (blocked && blocked[0] === r && blocked[1] === c) classes.push('sks-cell--blocked')
          const label = cell === '.' ? 'empty' : `${cell}${clue ? ', clue' : ', guess'}`
          return <span key={c} role="cell" className={classes.join(' ')} aria-label={`row ${r + 1}, column ${c + 1}, ${label}`}>{cell}</span>
        })}
      </div>)}
    </div>
    <p className="sks-status">
      {focus === null ? 'Search complete.' : `Cell row ${fr + 1}, column ${fc + 1}${step.digit ? `, digit ${step.digit}` : ''}`}
      {step.reason ? ` · rejected by the ${step.reason}` : ''}
    </p>
    <p className="sks-key">Bold outlined digits are clues. Amber digits are guesses. Red marks the cell that blocked a digit.</p>
    <style>{`
      .sks-scene{display:flex;flex-direction:column;gap:10px}
      .sks-board{display:inline-flex;flex-direction:column;align-self:center;border:2px solid #374151;background:#fff;color:#0f172a;}
      .sks-row{display:flex}
      .sks-cell{display:flex;align-items:center;justify-content:center;width:28px;height:28px;box-sizing:border-box;border:1px solid #d1d5db;font-size:13px;color:#111827;background:#fff}
      .sks-cell--edge-right{border-right:2px solid #374151}
      .sks-cell--edge-bottom{border-bottom:2px solid #374151}
      .sks-cell--unit{background:#eff6ff;color:#0f172a;}
      .sks-cell--clue{font-weight:800;outline:1px solid #111827}
      .sks-cell--guess{background:#fef3c7;color:#92400e;font-weight:600}
      .sks-cell--focus{background:#fbbf24;outline:2px solid #b45309;z-index:1;color:#0f172a;}
      .sks-cell--blocked{background:#fecaca;color:#991b1b;outline:2px solid #dc2626}
      .sks-status,.sks-key{margin:0;font-size:12px;color:var(--text-muted,#4b5563)}
    `}</style>
  </div>
}
