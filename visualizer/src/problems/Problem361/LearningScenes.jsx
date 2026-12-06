// Guided story scenes for Problem 361. Every picture is drawn from the trace frames of the run the learner is viewing.
import './Problem361Scene.css'

export const LEARNING_SCENES = [
  { id: 'grid-rules', title: 'Read the grid', description: 'Each cell is empty, an enemy, or a wall. A bomb can only be placed on an empty cell, and its blast stops at walls.' },
  { id: 'row-segment', title: 'Count a row segment', description: 'A row segment starts at the left edge or just past a wall. Counting its enemies once serves every empty cell in that segment.' },
  { id: 'col-segment', title: 'Count a column segment', description: 'A column segment starts at the top edge or just below a wall. Its count is stored in the counter for that column.' },
  { id: 'candidate-total', title: 'Total for a bomb cell', description: 'A bomb on an empty cell hits its row segment and its column segment. Their counts are added and compared with the best so far.' },
  { id: 'best-result', title: 'Best total', description: 'After every row and column segment has been counted and every empty cell tested, the best total is the answer.' },
]

const FRAME_PHASE = {
  'row-segment': 'row-scan',
  'col-segment': 'col-scan',
  'candidate-total': 'cell',
}

const keyOf = ([y, x]) => `${y},${x}`

// Beats for one scene. Each beat carries the frame it draws, so the picture and the narration come from the same step.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const meta = LEARNING_SCENES.find(item => item.id === scene.id)
  if (!meta) return []
  if (scene.id === 'grid-rules' || scene.id === 'best-result') {
    const frame = run.frames[scene.id === 'grid-rules' ? 0 : run.frames.length - 1]
    return [{ title: meta.title, narration: meta.description, frame }]
  }
  const phase = FRAME_PHASE[scene.id]
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: meta.title, narration: `${meta.description} ${frame.message}`, frame }))
}

function GridPicture({ grid, frame }) {
  const segmentKeys = new Set((frame?.segment?.cells ?? []).map(keyOf))
  const kind = frame?.segment?.kind
  const cursorKey = frame?.cursor ? keyOf(frame.cursor) : null
  const candidateKey = frame?.candidate ? `${frame.candidate.r},${frame.candidate.c}` : null
  const bestKey = frame?.bestCell ? keyOf(frame.bestCell) : null
  return <div className="be-grid" style={{ gridTemplateColumns: `repeat(${grid[0].length}, minmax(22px, 36px))` }}>
    {grid.flatMap((row, r) => row.map((cell, c) => {
      const key = `${r},${c}`
      const classes = ['be-cell', `be-cell--${cell === 'W' ? 'wall' : cell === 'E' ? 'enemy' : 'empty'}`]
      if (segmentKeys.has(key)) classes.push(kind === 'row' ? 'be-cell--row' : 'be-cell--col')
      if (key === cursorKey) classes.push('be-cell--cursor')
      if (key === candidateKey) classes.push('be-cell--candidate')
      if (key === bestKey) classes.push('be-cell--best')
      return <span key={key} className={classes.join(' ')} aria-label={`row ${r} column ${c}: ${cell}`}>
        {cell === '0' ? '·' : cell}
      </span>
    }))}
  </div>
}

function Legend() {
  return <p className="be-muted">Key: 0 empty (bomb spot), E enemy, W wall. Highlighted cells are the segment being counted.</p>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const meta = LEARNING_SCENES.find(item => item.id === id)
  if (!meta || !run) return <p>{scene.description || scene.title}</p>
  const frame = beat?.frame ?? (run.frames.find(f => f.phase === FRAME_PHASE[id]) || run.frames[0])
  const grid = run.input
  const narration = beat?.narration ?? meta.description

  if (id === 'grid-rules') return <>
    <p>{meta.description}</p>
    <Legend />
    <GridPicture grid={grid} frame={null} />
  </>

  if (id === 'row-segment' || id === 'col-segment') return <>
    <p>{narration}</p>
    <Legend />
    <GridPicture grid={grid} frame={frame} />
    <p>{frame?.segment ? `Enemies counted in this segment: ${frame.segment.count}.` : 'No segment starts at this step.'}</p>
  </>

  if (id === 'candidate-total') {
    const total = frame?.candidate?.total
    return <>
      <p>{narration}</p>
      <Legend />
      <GridPicture grid={grid} frame={frame} />
      {frame?.candidate && <p>
        Row segment {frame.rowHits} + column segment {frame.colHits[frame.candidate.c]} = <output>{total}</output>
        {frame.compare ? ` (${frame.compare.right.label} ${frame.compare.right.value}; ${frame.compare.verdict})` : ''}
      </p>}
    </>
  }

  if (id === 'best-result') return <>
    <p>{narration}</p>
    <GridPicture grid={grid} frame={frame} />
    <p>Best total: <output>{run.result}</output>{frame?.bestCell ? ` at (${frame.bestCell[0]},${frame.bestCell[1]})` : ''}</p>
  </>

  return <p>{meta.description}</p>
}
