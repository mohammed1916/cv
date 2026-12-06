import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Each cell shows its deflector. For a step frame the read cell, the cell it points at, and the ball's trail
// are highlighted from the frame's own path and row, so the picture matches the line the code is on.
function BoardView({ grid, step }) {
  const n = grid[0].length
  const path = step?.path ?? []
  const trail = new Set(path.map(([r, c]) => `${r},${c}`))
  const row = step?.row
  const ballCol = path.length ? path[path.length - 1][1] : null
  // The read cell is the cell the ball is standing on before the move; the target is where it would go.
  let readCell = null
  let target = null
  if (row !== undefined && ballCol !== null && step?.phase !== 'drop') {
    const from = step.phase === 'move' && path.length >= 2 ? path[path.length - 2][1] : ballCol
    readCell = `${row},${from}`
    const d = grid[row][from]
    const next = from + d
    target = { key: `${row},${next}`, off: next < 0 || next >= n, trap: step.phase === 'trap' }
  }
  return <table aria-label="Grid of deflectors" className="ball-grid-view">
    <tbody>{grid.map((cells, r) => <tr key={r}>
      {cells.map((v, c) => {
        const key = `${r},${c}`
        const classes = [
          trail.has(key) ? 'is-path' : '',
          key === readCell ? 'is-read' : '',
          target && key === target.key ? (target.trap ? 'is-trap' : 'is-target') : '',
        ].filter(Boolean).join(' ')
        return <td key={c} className={classes} data-row={r} data-col={c}
          style={key === readCell ? { fontWeight: 700, outline: '2px solid var(--primary)' } : undefined}>
          {v === 1 ? '→' : '←'}
        </td>
      })}
    </tr>)}</tbody>
  </table>
}

// Shows the exit column per drop column: finished columns show their answer, the rest show '?'.
function ColumnChips({ count, result, active = -1 }) {
  return <div className="guided-learning__pieces" aria-label="Columns">
    {Array.from({ length: count }, (_, c) => <span key={c} className="guided-learning__piece"
      style={c === active ? { fontWeight: 700, outline: '2px solid var(--primary)' } : undefined}>
      {c} → {result && c < result.length ? result[c] : '?'}
    </span>)}
  </div>
}

// Explains the move or trap in words that match the code line of the frame.
function StepFact({ grid, step }) {
  if (!step || step.row === undefined) return null
  const path = step.path
  const from = step.phase === 'move' && path.length >= 2 ? path[path.length - 2][1] : path[path.length - 1][1]
  const d = grid[step.row][from]
  const next = from + d
  const word = d === 1 ? 'right' : 'left'
  if (step.phase === 'trap') {
    const reason = next < 0 || next >= grid[0].length ? 'it would leave the board' : `the cell there points ${grid[step.row][next] === 1 ? 'right' : 'left'}, back toward the ball`
    return <p>Row {step.row}, column {from}: the cell points {word} to column {next}, but {reason}. The ball is stuck.</p>
  }
  return <p>Row {step.row}, column {from}: the cell points {word}, so the ball moves to column {next}.</p>
}

export default function LearningScenes({ scene, run, beat }) {
  const view = beat?.run ?? run
  if (!view) return null
  const grid = view.input
  const n = grid[0].length
  const id = scene.id
  const step = beat?.step ?? null
  const done = step?.snapshot?.result

  if (id === 'req-one-ball-per-column') return <>
    <BoardView grid={grid} />
    <ColumnChips count={n} result={null} />
  </>
  if (id === 'problem-expected-result' || id === 'select-trace-each-ball') return <>
    <BoardView grid={grid} />
    <ColumnChips count={n} result={view.result} />
  </>
  if (id === 'alt-row-by-row' || id === 'alt-memo-per-cell' || id === 'alt-trace-each-ball') return <>
    <BoardView grid={grid} />
    <p>{id === 'alt-trace-each-ball' ? 'Chosen for this problem: one ball at a time, reading one cell per row.' : 'Considered, not chosen for this problem.'}</p>
  </>
  if (id.startsWith('impl-')) return <>
    <BoardView grid={grid} step={step} />
    <StepFact grid={grid} step={step} />
    <ColumnChips count={n} result={done ?? null} active={step?.col ?? -1} />
  </>
  // Problem and requirement scenes: draw the board, with the example's first ball trail for context.
  return <>
    <BoardView grid={grid} step={step} />
    <ColumnChips count={n} result={null} />
  </>
}
