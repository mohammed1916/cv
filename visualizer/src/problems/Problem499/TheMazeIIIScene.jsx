// Unique scene for Problem 499: the maze, the ball's current roll, finalized cells and the heap of candidate routes.
// It reads only the step it is given, so seeking backward needs no history.
export default function TheMazeIIIScene({ run, step }) {
  const { maze, ball, hole } = run.input
  const cols = maze[0].length
  const sameCell = (cell, r, c) => Array.isArray(cell) && cell[0] === r && cell[1] === c
  const heapSorted = [...step.heap].sort((a, b) => a.dist - b.dist || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))

  return <div className="mz-scene">
    <p className="mz-note">The ball rolls until it hits a wall or drops into the hole. Routes compare by distance first, then by letters u, l, r, d.</p>
    <div className="mz-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(34px, 1fr))` }} aria-label="Maze">
      {maze.map((row, r) => row.map((value, c) => {
        const key = `${r},${c}`
        const isBall = sameCell(ball, r, c)
        const isHole = sameCell(hole, r, c)
        const isCurrent = sameCell(step.cell, r, c)
        const isTarget = step.roll && sameCell(step.roll.to, r, c)
        const isFinal = Object.prototype.hasOwnProperty.call(step.finalized, key)
        const className = ['mz-cell', value === 1 && 'mz-cell--wall', isFinal && 'mz-cell--final',
          isCurrent && 'mz-cell--current', isTarget && 'mz-cell--target'].filter(Boolean).join(' ')
        const label = isHole ? 'H' : isBall ? 'B' : isCurrent ? '●' : isTarget ? '→' : ''
        return <div key={key} className={className} aria-label={`cell ${r},${c}${value === 1 ? ' wall' : ''}${isFinal ? ' finalized' : ''}`}>
          <strong>{label}</strong>
        </div>
      }))}
    </div>
    <div className="mz-stats">
      <span>Popped cell: {step.cell ? `(${step.cell[0]},${step.cell[1]})` : '–'}</span>
      <span>Distance: {step.dist ?? '–'}</span>
      <span>Finalized: {Object.keys(step.finalized).length}</span>
      <span>Heap size: {step.heap.length}</span>
    </div>
    {step.roll && <p className="mz-status" role="status">Roll {step.roll.letter}: {step.roll.steps} step(s), stop at ({step.roll.to[0]},{step.roll.to[1]})</p>}
    <section aria-label="Candidate heap">
      <h4>Heap of candidates (smallest first)</h4>
      {heapSorted.length === 0 ? <span className="mz-empty">heap is empty</span> : (
        <ol className="mz-heap">
          {heapSorted.map((entry, index) => <li key={`${entry.r}-${entry.c}-${entry.path}`} className={index === 0 ? 'mz-heap-top' : ''}>
            ({entry.r},{entry.c}) · dist {entry.dist} · "{entry.path || 'empty'}"
          </li>)}
        </ol>
      )}
    </section>
    <div className="mz-best" role="status">Best route to hole: {step.best ?? (step.phase === 'done' ? 'impossible' : 'searching…')}</div>
    <style>{`
      .mz-scene{display:flex;flex-direction:column;gap:10px}
      .mz-note{margin:0;font-size:12px}
      .mz-grid{display:grid;gap:3px}
      .mz-cell{min-height:34px;display:flex;align-items:center;justify-content:center;border:1px solid #f59e0b;border-radius:4px;background:#fef3c7;font-size:12px;color:#92400e}
      .mz-cell--wall{background:#1f2937;border-color:#1f2937}
      .mz-cell--final{background:#fde68a;color:#0f172a;}
      .mz-cell--current{outline:3px solid #dc2626;outline-offset:1px}
      .mz-cell--target{outline:3px solid #2563eb;outline-offset:1px}
      .mz-stats{display:flex;flex-wrap:wrap;gap:10px;font-size:12px}
      .mz-status{margin:0;font-size:12px;font-weight:600}
      .mz-scene h4{margin:0 0 6px;font-size:12px}
      .mz-heap{margin:0;padding-left:18px;font-family:monospace;font-size:12px}
      .mz-heap-top{font-weight:700;color:#a36907}
      .mz-empty{color:var(--text-muted);font-size:12px}
      .mz-best{padding:8px;border:2px solid #f59e0b;border-radius:6px;font-family:monospace;font-weight:700;text-align:center}
    `}</style>
  </div>
}
