// Guided story scenes for Game of Life. Every picture is drawn from the frames of the same run the walkthrough uses,
// so the grid always matches the pseudocode line that is highlighted.

const cellKey = (r, c) => `${r}:${c}`

const CELL = {
  base: { width: 26, height: 26, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 11, fontWeight: 700 },
  live: { background: '#1e293b', color: '#f8fafc' },
  dead: { background: 'var(--surface)', color: 'var(--text-muted)' },
  current: { outline: '3px solid #2563eb', outlineOffset: 0 },
  neighbour: { outline: '2px dashed #f59e0b', outlineOffset: 0 },
}

// A grid of cells. The highlight sets are optional, so the next-generation grid can show only the cell being written.
function Grid({ label, grid, current = null, neighbours = new Set(), dimmed = false }) {
  return <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
    <figcaption style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', maxWidth: 220 }}>{label}</figcaption>
    <div role="img" aria-label={label} style={{ display: 'flex', flexDirection: 'column', gap: 3, opacity: dimmed ? 0.7 : 1 }}>
      {grid.map((row, r) => <div key={r} style={{ display: 'flex', gap: 3 }}>
        {row.map((value, c) => {
          const key = cellKey(r, c)
          const style = { ...CELL.base, ...(value === 1 ? CELL.live : CELL.dead), ...(neighbours.has(key) ? CELL.neighbour : {}), ...(current === key ? CELL.current : {}) }
          return <span key={c} style={style}>{value}</span>
        })}
      </div>)}
    </div>
  </figure>
}

// The current board beside the next generation, with optional highlights on the cell being decided.
function Pair({ frame, showNext = true, highlightNeighbours = true }) {
  const current = frame.current ? cellKey(...frame.current) : null
  const neighbours = new Set(highlightNeighbours ? frame.neighbours.map(([r, c]) => cellKey(r, c)) : [])
  return <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
    <Grid label="Current generation (read-only while counting)" grid={frame.board} current={current} neighbours={neighbours} />
    {showNext && <Grid label="Next generation (being written)" grid={frame.next} current={current} dimmed />}
  </div>
}

const RULES = [
  { id: 'survive', text: 'A live cell with 2 or 3 live neighbours stays live.' },
  { id: 'die', text: 'A live cell with fewer than 2 or more than 3 live neighbours dies.' },
  { id: 'born', text: 'A dead cell with exactly 3 live neighbours becomes live.' },
  { id: 'stay-dead', text: 'Every other dead cell stays dead.' },
]

// Starting point: the rules are listed once, and the next grid starts empty while the board is still unchanged.
function StartScene({ frame }) {
  return <>
    <Pair frame={frame} highlightNeighbours={false} />
    <ul style={{ margin: '8px 0', paddingLeft: 18, fontSize: 13 }}>
      {RULES.map(rule => <li key={rule.id}>{rule.text}</li>)}
    </ul>
    <p style={{ fontSize: 13 }}>The board is not changed yet. Every decision reads from it, and the answer is written into the empty grid on the right.</p>
  </>
}

// Counting: the cell being decided is outlined, and its in-bounds neighbours are dashed.
function CountScene({ frame }) {
  return <>
    <Pair frame={frame} showNext={false} />
    <p style={{ fontSize: 13 }}>Live neighbours of the outlined cell: <output>{frame.live}</output>. Only the eight surrounding cells that exist on the board are counted, so an edge cell has fewer.</p>
  </>
}

// Deciding: the rule that applies, and the comparison the rule rests on, drawn from the frame.
function DecideScene({ frame }) {
  const { compare } = frame
  return <>
    <Pair frame={frame} />
    <p style={{ fontSize: 13 }}>
      {frame.board[frame.current[0]][frame.current[1]] === 1 ? 'Live' : 'Dead'} cell at row {frame.current[0]}, column {frame.current[1]}:
      {' '}{compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}.
      {' '}{compare.verdict}
    </p>
    <p style={{ fontSize: 13 }}>Written into the next grid as <output>{frame.decided}</output>. The board itself is still unchanged.</p>
  </>
}

// Copy and finish: the next generation replaces the board, which is the answer.
function FinishScene({ frame }) {
  const finished = frame.phase === 'done'
  return <>
    <Pair frame={frame} showNext={!finished} />
    <p style={{ fontSize: 13 }}>
      {finished
        ? <>The board now shows the next generation, with <output>{frame.next.flat().filter(cell => cell === 1).length}</output> live cells.</>
        : 'Every cell has been decided from the original board, so the finished grid is copied over the board.'}
    </p>
  </>
}

// The step text and the frame it draws, grouped into the four implementation scenes.
const SCENE_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-count': frame => frame.phase === 'count',
  'impl-decide': frame => frame.phase === 'decide',
  'impl-finish': frame => frame.phase === 'copy' || frame.phase === 'done',
}

const SCENE_TEXT = {
  'impl-start': 'Start with an all-dead next-generation grid. The current board stays as it is while every cell is checked.',
  'impl-count': 'For each cell, count the live cells among its eight neighbours on the untouched board. Edge cells have fewer neighbours.',
  'impl-decide': 'Apply the four rules to this cell using the count, and write the result into the next grid at the same position.',
  'impl-finish': 'Once every cell is decided, copy the next grid over the board. The copy is the only change to the board.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = SCENE_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  const filter = SCENE_FILTERS[id]
  if (!filter) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>

  const Scene = { 'impl-start': StartScene, 'impl-count': CountScene, 'impl-decide': DecideScene, 'impl-finish': FinishScene }[id]
  return <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>{frames.map((frame, index) => <li key={index} style={{ marginBottom: 12 }}>
    <p style={{ fontSize: 13, margin: '0 0 6px' }}>{frame.message}</p>
    <Scene frame={frame} />
  </li>)}</ol>
}
