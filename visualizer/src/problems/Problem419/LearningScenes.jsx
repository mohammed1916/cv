// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

// Each implementation scene shows the trace frames that match one decision in the code.
const FRAME_FILTERS = {
  'scan-water': frame => frame.phase === 'scan' && frame.verdict === 'water',
  'scan-ship-cell': frame => frame.phase === 'scan' && frame.verdict === 'ship',
  'skip-cell-above': frame => frame.verdict === 'up',
  'skip-cell-left': frame => frame.verdict === 'left',
  'count-new-ship': frame => frame.phase === 'found_ship',
}

const IMPLEMENTATION_TEXT = {
  'scan-water': 'Water cells are skipped at once, because only an X can belong to a ship.',
  'scan-ship-cell': 'An X cell is a ship cell. The next two checks decide whether it starts a new ship.',
  'skip-cell-above': 'The cell above is already a ship, so this X continues that ship and is not counted again.',
  'skip-cell-left': 'The cell to the left is already a ship, so this X continues that ship and is not counted again.',
  'count-new-ship': 'Neither neighbour is a ship, so this X is the top-left cell of a new ship. The count goes up by one.',
}

// Scenes that explain the setup, the end, or the input/output link. The frame is the first or last trace frame.
const FRAME_SCENES = {
  init: { phase: 'init', text: 'Start with zero ships. The count only changes at the top-left cell of each ship.' },
  done: { phase: 'done', text: 'Every cell has been scanned, so the running count is final.' },
  'input-output': { phase: 'done', text: 'The count after every cell has been checked is the answer for this board.' },
}

const cellLabel = (row, col) => `(${row}, ${col})`

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const fixed = FRAME_SCENES[scene.id]
  if (fixed) {
    const frame = run.frames.find(item => item.phase === fixed.phase) ?? null
    return [{ title: scene.title, narration: fixed.text, frame }]
  }
  return scene.description ? [{ title: scene.title, narration: scene.description, frame: null }] : []
}

// Draws the board. Water is muted, X cells are ships, the cell being checked is outlined in pink,
// the neighbour it is compared with is dashed, and the top-left cells of counted ships are green.
function BoardView({ board, frame, finished }) {
  const starts = new Set((frame?.starts ?? []).map(([r, c]) => `${r},${c}`))
  const neighbour = frame?.verdict === 'up'
    ? [frame.row - 1, frame.col]
    : frame?.verdict === 'left' ? [frame.row, frame.col - 1] : null
  const isNeighbour = (r, c) => neighbour && neighbour[0] === r && neighbour[1] === c
  return <div aria-label="Board" style={{ display: 'inline-grid', gap: 4, padding: 8, border: '1px solid var(--border)', borderRadius: 6, gridTemplateColumns: `repeat(${board[0].length}, minmax(32px, 1fr))` }}>
    {board.map((row, i) => row.map((cell, j) => {
      const current = frame && frame.row === i && frame.col === j
      const started = starts.has(`${i},${j}`)
      const ship = cell === 'X'
      const style = {
        minWidth: 32, minHeight: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        borderRadius: 4, border: '2px solid var(--border)', fontFamily: 'monospace', fontWeight: 700, fontSize: 13,
        background: 'var(--surface)', color: ship ? '#7c2d12' : 'var(--text-muted)',
      }
      if (ship) Object.assign(style, { background: '#fed7aa', borderColor: '#f97316' })
      if (started) Object.assign(style, { background: '#bbf7d0', borderColor: '#15803d', color: '#0f172a' })
      if (isNeighbour(i, j)) Object.assign(style, { outline: '2px dashed #0284c7' })
      if (current) Object.assign(style, { background: '#fbcfe8', borderColor: '#be185d', color: '#0f172a' })
      const tag = current ? 'checking' : isNeighbour(i, j) ? 'neighbour' : started ? 'start' : ''
      return <span key={`${i}-${j}`} aria-label={`cell ${i},${j} ${ship ? 'ship' : 'water'}${tag ? ' ' + tag : ''}`} style={style}>
        <span>{cell}</span>
        {tag && <small style={{ fontSize: 9 }}>{tag}</small>}
      </span>
    }))}
    {finished && <span style={{ gridColumn: '1 / -1', fontSize: 11, color: 'var(--text-muted)' }}>Final board</span>}
  </div>
}

// Shows the comparison the code makes, using the values from the frame.
function Comparison({ frame }) {
  if (!frame?.compare) return null
  const { left, right, op } = frame.compare
  return <p aria-label="Comparison" style={{ margin: '6px 0', fontFamily: 'monospace' }}>
    {left.label} = <output>{String(left.value)}</output> {op} {right.label} = <output>{String(right.value)}</output>
    {frame.compare.verdict ? <> · {frame.compare.verdict}</> : null}
  </p>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const frame = beat?.frame ?? null
  const board = run.input
  const finished = scene.id === 'done' || scene.id === 'input-output'
  const counted = finished ? run.result : (frame?.count ?? 0)
  const text = beat?.narration ?? scene.description ?? ''
  const where = frame && frame.row != null ? `Checking cell ${cellLabel(frame.row, frame.col)}.` : null

  return <section aria-label={`${scene.title} scene`} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <BoardView board={board} frame={frame} finished={finished} />
    {where && <p style={{ margin: 0 }}>{where}</p>}
    <Comparison frame={frame} />
    <p style={{ margin: 0 }}>{text}</p>
    <p style={{ margin: 0 }}>Ships counted so far: <output>{counted}</output>{finished ? ' (answer)' : ''}</p>
  </section>
}
