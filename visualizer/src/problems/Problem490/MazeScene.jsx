// Unique scene for Problem 490: the maze with start S, destination D, the ball's current stop,
// the roll being tested, the queue of stopping cells, and the visited stops.
// Every state is also named in text, so the scene reads without color.
export default function MazeScene({ run, step }) {
  const { maze, start, destination } = run.input
  const visited = new Set(step.visited)
  const queued = new Set(step.queue.map(cell => `${cell[0]},${cell[1]}`))
  const stopKey = step.stop ? `${step.stop[0]},${step.stop[1]}` : null
  const currentKey = step.cell ? `${step.cell[0]},${step.cell[1]}` : null

  return <div className="mz-scene">
    <div className="mz-grid" style={{ gridTemplateColumns: `repeat(${maze[0].length}, 34px)` }}
      role="img" aria-label={`Maze with the ball at ${currentKey ?? 'start'} and destination at ${destination.join(', ')}`}>
      {maze.map((row, r) => row.map((cell, c) => {
        const key = `${r},${c}`
        const isStart = r === start[0] && c === start[1]
        const isDest = r === destination[0] && c === destination[1]
        const isCurrent = key === currentKey
        const isStop = key === stopKey
        let className = 'mz-cell'
        if (cell === 1) className += ' mz-cell--wall'
        else if (visited.has(key)) className += ' mz-cell--seen'
        if (queued.has(key)) className += ' mz-cell--queued'
        if (isStop) className += ' mz-cell--stop'
        if (isCurrent) className += ' mz-cell--current'
        const label = cell === 1 ? '■' : isCurrent ? 'B' : isDest ? 'D' : isStart ? 'S' : ''
        return <div key={key} className={className} title={`(${r}, ${c})`}>
          {label}
        </div>
      }))}
    </div>
    <p className="mz-note">
      <strong>Ball</strong> at {currentKey ? `(${currentKey})` : 'start'}
      {step.dir ? <> · <strong>Rolling</strong> {step.dir} to ({step.stop[0]}, {step.stop[1]})</> : null}
      {step.added === true ? ' · new stop, queued' : step.added === false ? ' · already seen, skipped' : ''}
    </p>
    <p className="mz-note">
      Queue: {step.queue.length === 0 ? 'empty' : step.queue.map(cell => `(${cell[0]},${cell[1]})`).join(' ')}
      {' · '}Seen stops: {step.visited.length}
    </p>
    <p className="mz-legend">
      Legend: S start, D destination, B ball, ■ wall. Teal = seen stop, dashed amber = queued, orange outline = latest roll stop.
    </p>

    <style>{`
      .mz-scene{display:flex;flex-direction:column;gap:10px}
      .mz-grid{display:grid;gap:2px;justify-content:start}
      .mz-cell{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px;font-size:12px;font-weight:700;background:var(--surface2)}
      .mz-cell--wall{background:#1f2937;color:#9ca3af;border-color:#111827}
      .mz-cell--seen{background:#ccfbf1;color:#134e4a}
      .mz-cell--queued{border:2px dashed #d97706}
      .mz-cell--stop{outline:3px solid #f97316;outline-offset:-3px}
      .mz-cell--current{background:#bfdbfe;color:#1e3a8a}
      .mz-note,.mz-legend{margin:0;font-size:12px}
      .mz-legend{opacity:.8}
    `}</style>
  </div>
}
