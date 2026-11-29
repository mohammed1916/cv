// Unique scene for Problem 419: the board with the current cell, the neighbour it is compared with,
// and the ship starts counted so far. Reads only the step it is given.
export default function BattleshipsScene({ run, step }) {
  const board = run.input
  const starts = new Set(step.starts.map(([r, c]) => `${r},${c}`))
  const up = step.verdict === 'up' ? [step.row - 1, step.col] : null
  const left = step.verdict === 'left' ? [step.row, step.col - 1] : null
  const isUp = (r, c) => up && up[0] === r && up[1] === c
  const isLeft = (r, c) => left && left[0] === r && left[1] === c

  return <div className="bs-scene">
    <section aria-label="Board">
      <h4>Board</h4>
      <div className="bs-grid" style={{ gridTemplateColumns: `repeat(${board[0].length}, minmax(34px, 1fr))` }}>
        {board.map((row, i) => row.map((cell, j) => {
          const current = step.row === i && step.col === j
          const cls = [
            'bs-cell',
            cell === 'X' ? 'bs-cell--ship' : 'bs-cell--water',
            current ? 'bs-cell--current' : '',
            isUp(i, j) || isLeft(i, j) ? 'bs-cell--neighbour' : '',
            starts.has(`${i},${j}`) ? 'bs-cell--start' : '',
          ].join(' ')
          const tag = starts.has(`${i},${j}`) ? 'start' : isUp(i, j) ? 'above' : isLeft(i, j) ? 'left' : ''
          return <div key={`${i}-${j}`} className={cls} aria-label={`cell ${i},${j} ${cell === 'X' ? 'ship' : 'water'}${tag ? ' ' + tag : ''}`}>
            <span>{cell}</span>{tag && <small>{tag}</small>}
          </div>
        }))}
      </div>
    </section>
    <section aria-label="Check">
      <h4>Check</h4>
      <p className="bs-check">{step.verdict === 'up' ? 'Cell above is a ship: skip'
        : step.verdict === 'left' ? 'Cell to the left is a ship: skip'
        : step.verdict === 'start' ? 'Nothing above or left: new ship'
        : step.verdict === 'ship' ? 'Ship cell: checking neighbours'
        : step.verdict === 'water' ? 'Water: skip'
        : 'Waiting for the scan'}</p>
    </section>
    <section aria-label="Ship count">
      <h4>Ships counted: <strong>{step.count}</strong> of {run.result}</h4>
    </section>
    <style>{`
      .bs-scene{display:flex;flex-direction:column;gap:12px}
      .bs-scene h4{margin:0 0 6px;font-size:12px}
      .bs-grid{display:grid;gap:4px;width:fit-content;padding:8px;border:1px solid var(--border);border-radius:6px}
      .bs-cell{min-width:34px;min-height:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:4px;border:2px solid var(--border);font-size:13px;font-weight:700}
      .bs-cell small{font-size:9px;font-weight:600}
      .bs-cell--water{color:var(--text-muted)}
      .bs-cell--ship{background:#fed7aa;border-color:#f97316;color:#7c2d12}
      .bs-cell--neighbour{outline:2px dashed #0284c7}
      .bs-cell--current{background:#fbcfe8;border-color:#be185d;color:#0f172a;}
      .bs-cell--start{background:#bbf7d0;border-color:#15803d;color:#0f172a;}
      .bs-check{margin:0;font-size:12px}
    `}</style>
  </div>
}
