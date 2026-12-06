// Scenes for the guided story. Every grid is drawn from the frames of the same run the walkthrough uses.

const MAX_FRAMES_SHOWN = 12

// Each scene id maps to the trace frames that show its mechanic. Scenes without a filter draw one snapshot.
const FRAME_FILTERS = {
  'spiral-boundaries': frame => frame.phase === 'init',
  'spiral-region-check': frame => frame.phase === 'check_while',
  'spiral-top-row': frame => frame.phase === 'visit_top',
  'spiral-top-moves': frame => frame.phase === 'shrink_top',
  'spiral-right-column': frame => frame.phase === 'visit_right',
  'spiral-right-moves': frame => frame.phase === 'shrink_right',
  'spiral-bottom-guard': frame => frame.phase === 'check_bottom',
  'spiral-bottom-row': frame => frame.phase === 'visit_bottom' || frame.phase === 'shrink_bottom',
  'spiral-left-guard': frame => frame.phase === 'check_left',
  'spiral-left-column': frame => frame.phase === 'visit_left' || frame.phase === 'shrink_left',
  'spiral-done': frame => frame.phase === 'done' || frame.phase === 'empty',
}

// Narration for scenes that are not tied to one frame kind. Each beat is two to four sentences.
const SCENE_TEXT = {
  'spiral-input': 'The input is a rectangular grid of integers, at most 10 by 10. The output lists every value once, in clockwise order that starts at the top-left cell. An empty grid gives an empty list.',
  'spiral-plan': 'Think of the grid as a set of rings. Walk one side at a time, and after each side move that boundary one step inward. The unvisited cells always form a smaller rectangle.',
  'spiral-edge-single-row': 'A single row has no inner rings. The top side visits every cell, then the boundary moves below the grid, so the guard stops the bottom side from repeating those cells.',
  'spiral-edge-single-column': 'A single column works the same way. The right side visits the column, and the left side is skipped by its guard so no cell is listed twice.',
  'spiral-done': 'Every cell has been visited once and the boundaries have crossed, so the walk stops. The collected values are the answer in spiral order.',
}

const CELL = {
  base: { width: 44, minHeight: 44, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', boxSizing: 'border-box', position: 'relative' },
  outside: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.55 },
  region: { background: 'var(--surface-alt, #eef2ff)', color: 'var(--text)' },
  done: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  current: { outline: '3px solid #f59e0b', outlineOffset: -3, fontWeight: 700 },
}

// Draws the grid for one frame: visited cells with their visit order, the unvisited region, and the cell being visited.
function Grid({ matrix, frame }) {
  const rows = matrix.length
  const cols = rows === 0 ? 0 : matrix[0].length
  if (rows === 0 || cols === 0) return <p><em>The grid is empty, so there is nothing to visit.</em></p>
  const order = new Map(frame.visited.map(([row, col], index) => [`${row},${col}`, index + 1]))
  const regionEmpty = frame.top > frame.bottom || frame.left > frame.right
  const inRegion = (row, col) => !regionEmpty && row >= frame.top && row <= frame.bottom && col >= frame.left && col <= frame.right
  return <div aria-label="Grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 44px)`, gap: 3, margin: '8px 0', width: 'max-content' }}>
    {matrix.map((line, row) => line.map((value, col) => {
      const key = `${row},${col}`
      const visitNumber = order.get(key)
      const current = frame.cell && frame.cell[0] === row && frame.cell[1] === col
      const style = {
        ...CELL.base,
        ...(visitNumber ? CELL.done : inRegion(row, col) ? CELL.region : CELL.outside),
        ...(current ? CELL.current : null),
      }
      return <span key={key} aria-label={`row ${row}, column ${col}, value ${value}${visitNumber ? `, visit ${visitNumber}` : ''}`} style={style}>
        <span>{value}</span>
        {visitNumber && <small style={{ position: 'absolute', top: 1, right: 3, fontSize: '0.65em' }}>#{visitNumber}</small>}
      </span>
    }))}
  </div>
}

// The four boundaries of the unvisited region at one frame.
function Bounds({ frame }) {
  const regionEmpty = frame.top > frame.bottom || frame.left > frame.right
  return <p aria-label="Boundaries">
    top {frame.top}, bottom {frame.bottom}, left {frame.left}, right {frame.right}
    {regionEmpty ? ' (the region is empty)' : ''}
  </p>
}

// The loop test or guard comparison behind a frame, when the frame has one.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison">
    {left.label} {left.value} {op} {right.label} {right.value}: {verdict}
  </p>
}

function Snapshot({ matrix, frame, caption }) {
  return <figure style={{ margin: '8px 0' }}>
    <Grid matrix={matrix} frame={frame} />
    <Bounds frame={frame} />
    <Compare frame={frame} />
    {frame.skipped && <p role="status"><em>This side is skipped, so no cell is visited twice.</em></p>}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

// The first frame of the run, used by scenes that describe the whole grid before any walk.
function firstFrame(run) {
  return run.frames[0]
}

function FrameScene({ run, scene }) {
  const matrix = run.input
  const filter = FRAME_FILTERS[scene.id]
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const shown = frames.slice(0, MAX_FRAMES_SHOWN)
  return <ol>
    {shown.map((frame, index) => <li key={index}>
      <Snapshot matrix={matrix} frame={frame} caption={frame.why} />
    </li>)}
    {frames.length > shown.length && <li><em>{frames.length - shown.length} more of the same kind follow in the walk.</em></li>}
  </ol>
}

// Empty grids and one-row or one-column grids are shown with the same snapshot as the walk.
function EdgeScene({ run, scene }) {
  const matrix = run.input
  const frame = run.frames[run.frames.length - 1] ?? firstFrame(run)
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <Snapshot matrix={matrix} frame={frame} caption={`Result for this input: ${run.result.length ? run.result.join(', ') : 'empty list'}.`} />
  </>
}

// Returns one narrated step for each frame that the scene shows, or one step for a text scene.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_FILTERS[id]) return <FrameScene run={run} scene={scene} />

  if (id === 'spiral-input' || id === 'spiral-plan') {
    const frame = firstFrame(run)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Snapshot matrix={run.input} frame={frame} caption={null} />
    </>
  }

  if (id === 'spiral-edge-single-row' || id === 'spiral-edge-single-column') {
    return <EdgeScene run={run} scene={scene} />
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
