// Unique scene for Problem 79: the letter grid with the current path numbered in order, the
// active cell outlined, and the word shown letter by letter with matched letters filled.
// Reads only the frame it is given.
export default function WordSearchScene({ run, step }) {
  const { board, word } = run.input
  const order = new Map(step.path.map(([r, c], index) => [`${r},${c}`, index + 1]))
  const isCurrent = (r, c) => step.cell && step.cell[0] === r && step.cell[1] === c
  const isStart = (r, c) => step.startCell && step.startCell[0] === r && step.startCell[1] === c
  const rejected = step.phase === 'check' && step.message.includes('rejected')

  return <div className="wsd79-scene">
    <div className="wsd79-board" role="table" aria-label="Letter grid">
      {board.map((row, r) => <div key={r} role="row" className="wsd79-row">
        {row.map((letter, c) => {
          const key = `${r},${c}`
          const number = order.get(key)
          const classes = ['wsd79-cell']
          if (number) classes.push('wsd79-cell--path')
          if (isCurrent(r, c)) classes.push('wsd79-cell--current')
          if (isStart(r, c)) classes.push('wsd79-cell--start')
          if (rejected && isCurrent(r, c)) classes.push('wsd79-cell--rejected')
          return <div key={c} role="cell" className={classes.join(' ')} title={`(${r}, ${c})`}>
            <strong>{letter}</strong>
            <small>{number ? `#${number}` : `${r},${c}`}</small>
          </div>
        })}
      </div>)}
    </div>

    <section aria-label="Word progress">
      <h4>Word "{word}"</h4>
      <div className="wsd79-word">
        {[...word].map((letter, index) => {
          const classes = ['wsd79-letter']
          if (index < step.matched) classes.push('wsd79-letter--matched')
          if (index === step.matched && step.phase !== 'done' && step.phase !== 'not_found') classes.push('wsd79-letter--next')
          return <span key={index} className={classes.join(' ')}>{letter}</span>
        })}
      </div>
      <p className="wsd79-note">
        Matched {step.matched} of {word.length} letters.
        {step.startCell ? ` Start cell (${step.startCell[0]}, ${step.startCell[1]}), attempt ${step.attempts}.` : ''}
        {' '}Numbers show the current path. Cells are never reused on one path.
      </p>
    </section>

    <style>{`
      .wsd79-scene{display:flex;flex-direction:column;gap:12px}
      .wsd79-scene h4{margin:0 0 6px;font-size:12px}
      .wsd79-board{display:inline-flex;flex-direction:column;gap:4px;align-self:flex-start}
      .wsd79-row{display:flex;gap:4px}
      .wsd79-cell{width:44px;height:50px;border-radius:6px;border:1px solid var(--border);display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f9fafb;color:#111827}
      .wsd79-cell strong{font-size:17px}
      .wsd79-cell small{font-size:10px;color:#4b5563}
      .wsd79-cell--path{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .wsd79-cell--start{border:2px dashed #7c3aed}
      .wsd79-cell--current{outline:3px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .wsd79-cell--rejected{outline:3px solid #dc2626;background:#fee2e2;color:#0f172a;}
      .wsd79-word{display:flex;gap:4px;flex-wrap:wrap}
      .wsd79-letter{min-width:24px;padding:4px 6px;border-radius:4px;border:1px solid var(--border);text-align:center;font-family:monospace;font-weight:700;color:#111827;background:#f9fafb}
      .wsd79-letter--matched{background:#bbf7d0;border-color:#15803d;color:#0f172a;}
      .wsd79-letter--next{border:2px solid #f59e0b}
      .wsd79-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
