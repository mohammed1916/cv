// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// The default run for scenes that have no user input of their own. These boards are authored for this lesson.
export const SAMPLE_INPUT = '{"board":[["X","X","X","X","O"],["O","O","O","X","X"],["X","X","O","X","X"],["O","X","X","O","X"],["X","X","X","X","X"]]}'

const DIAGONAL_INPUT = '{"board":[["O","X","X"],["X","O","X"],["X","X","X"]]}'

const traceFor = text => buildTrace(parseInput(text))

// Each scene is one teaching step. Impl scenes group the trace frames by action.
export const SCENES = [
  { id: 'input-output', title: 'Input and output', stage: 'problem' },
  { id: 'expected-answer', title: 'What must change', stage: 'problem' },
  { id: 'req-four-directions', title: 'Only side-by-side contact counts', stage: 'problem' },
  { id: 'req-border-escape', title: 'Border O cells are safe', stage: 'problem' },
  { id: 'intuition-flood-from-border', title: 'Flood from the edges', stage: 'intuition' },
  { id: 'intuition-mark-then-decide', title: 'Mark first, decide later', stage: 'intuition' },
  { id: 'impl-start', title: 'Read the board size', stage: 'implementation' },
  { id: 'impl-border-scan', title: 'Scan the border', stage: 'implementation' },
  { id: 'impl-flood', title: 'Flood through O cells', stage: 'implementation' },
  { id: 'impl-sweep', title: 'Sweep the board', stage: 'implementation' },
  { id: 'impl-done', title: 'Final board', stage: 'implementation' },
  { id: 'chosen-strategy', title: 'One flood and one sweep', stage: 'chosen' },
  { id: 'edge-single-cell', title: 'One cell', stage: 'edge' },
  { id: 'edge-single-row', title: 'One row', stage: 'edge' },
  { id: 'edge-all-x', title: 'No O cells', stage: 'edge' },
  { id: 'edge-diagonal-only', title: 'Diagonal contact', stage: 'edge' },
  { id: 'edge-border-ring', title: 'A ring on the border', stage: 'edge' },
  { id: 'edge-enclosed-block', title: 'Enclosed two by two block', stage: 'edge' },
]

export const EDGE_EXAMPLES = [
  { sceneId: 'edge-single-cell', label: 'One O cell on its own', input: '{"board":[["O"]]}' },
  { sceneId: 'edge-single-row', label: 'One row with O cells at both ends', input: '{"board":[["O","X","O"]]}' },
  { sceneId: 'edge-all-x', label: 'A board with only X cells', input: '{"board":[["X","X"],["X","X"]]}' },
  { sceneId: 'edge-diagonal-only', label: 'O cells that touch only at corners', input: DIAGONAL_INPUT },
  { sceneId: 'edge-border-ring', label: 'A ring of O cells around one X', input: '{"board":[["O","O","O"],["O","X","O"],["O","O","O"]]}' },
  { sceneId: 'edge-enclosed-block', label: 'A two by two O block inside X', input: '{"board":[["X","X","X","X"],["X","O","O","X"],["X","O","O","X"],["X","X","X","X"]]}' },
]

// Implementation scenes show the trace frames whose action belongs to one stage of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-border-scan': frame => ['scan-vertical', 'scan-horizontal', 'border-start'].includes(frame.action),
  'impl-flood': frame => ['dfs-visit', 'dfs-neighbor'].includes(frame.action),
  'impl-sweep': frame => ['sweep-start', 'sweep-restore', 'sweep-capture'].includes(frame.action),
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start by reading the board size, because every later bounds check uses R and C. The board has not been changed yet.',
  'impl-border-scan': 'Scan the left and right columns, then the top and bottom rows, and start a flood at each O found there. Each start cell is still O at that moment, so it is a new region to protect.',
  'impl-flood': 'The flood checks the four neighbours of a cell and moves only into cells that are still O. Each visited cell is marked E straight away, so it is never visited twice.',
  'impl-sweep': 'The sweep goes through every cell in row order. An O left at this point was never reached from the border, so it becomes X, and each E goes back to O.',
  'impl-done': 'Every cell has been checked, so the board holds the final answer. No safe mark is left behind.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with one field, board, holding a grid of single-character cells. Each cell is either X or O. The result is the same grid after every O that cannot connect to the edge of the grid has been changed to X.',
  'expected-answer': 'An O cell is kept when a chain of O cells links it to a border cell, moving only up, down, left or right. Every other O is enclosed and becomes X. X cells never change, and an O on the border is always kept.',
  'req-four-directions': 'Only neighbours that share an edge count as connected, so a diagonal touch does not link two O cells. In the small grid here, the O in the top-left corner touches the middle O only at a corner. The middle O has no side-by-side route to the border, so it flips to X.',
  'req-border-escape': 'A border cell sits on the first or last row, or on the first or last column. An O there cannot be enclosed, because nothing lies beyond the edge to close it in. Every O connected to such a cell through O neighbours is kept as well.',
  'intuition-flood-from-border': 'Searching from the border finds exactly the O cells that can escape, because the search only moves through O cells. Starting from the outside is simpler than checking each enclosed region on its own. Each border O starts one flood, and the flood marks what it reaches as safe.',
  'intuition-mark-then-decide': 'Once the floods finish, E marks the cells that are safe and O marks the cells that are still unresolved. A leftover O was never reached from the border, so it is enclosed. The sweep turns those into X and turns each E back into O.',
  'chosen-strategy': 'The solution runs one border flood, then one sweep over the whole grid. Each cell is marked at most once, so the time is O(R x C) for an R by C board. The safe marks are written into the board itself, so no separate visited array is needed.',
  'edge-single-cell': 'A single O cell is on every border at once, so nothing can enclose it. The flood marks it safe and the sweep restores it. The result is the same as the input.',
  'edge-single-row': 'In a single row, every cell is on the border. Each O therefore starts its own flood and stays O, so nothing is captured. This case checks that the border scan works when R is 1.',
  'edge-all-x': 'With no O cells, the border scan finds nothing to start from and the sweep changes nothing. The board is returned unchanged, which is a valid answer.',
  'edge-diagonal-only': 'The O in the top-left corner is on the border and is kept. The O in the centre touches it only at a corner, so it has no side-by-side route out and becomes X. Diagonal contact never saves a cell.',
  'edge-border-ring': 'Every O in this ring sits on the border, so every one of them is kept. The X in the middle has no O neighbours to change, so the board stays the same. A ring that touches the edge cannot enclose anything.',
  'edge-enclosed-block': 'The four O cells form a block that no border O touches. The floods never reach it, so the sweep flips all four to X. The border of X cells around it is left as it is.',
}

const CELL_KIND = {
  wall: { background: 'var(--border, #cbd5e1)', color: 'var(--text)' },
  open: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700 },
  safe: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  captured: { background: '#f97316', color: '#fff', fontWeight: 700 },
  restored: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, outline: '2px solid var(--primary)', outlineOffset: -2 },
}

const LEGEND = [
  ['wall', 'X wall'],
  ['open', 'O still unresolved'],
  ['safe', 'E safe, reached from the border'],
  ['captured', 'flipped to X in this step'],
  ['restored', 'safe cell restored to O'],
]

const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1]
const inList = (list, r, c) => (list || []).some(([lr, lc]) => lr === r && lc === c)

// Marks taken from one trace frame. The frame carries the board, the current cell and the neighbours.
const marksOf = frame => ({
  current: frame?.currentCell ?? null,
  neighbors: frame?.activeNeighbors ?? [],
  captured: frame?.capturedCells ?? [],
  restored: frame?.restoredCells ?? [],
})

// Compares the starting board with the final one, so the sweep's flips can be highlighted.
const finalMarks = run => {
  const captured = []
  const restored = []
  run.initialBoard.forEach((row, r) => row.forEach((value, c) => {
    const after = run.finalBoard[r][c]
    if (value === 'O' && after === 'X') captured.push([r, c])
    if (value === 'O' && after === 'O') restored.push([r, c])
  }))
  return { current: null, neighbors: [], captured, restored }
}

function kindOf(value, r, c, marks) {
  if (inList(marks.captured, r, c)) return 'captured'
  if (inList(marks.restored, r, c)) return 'restored'
  if (value === 'X') return 'wall'
  if (value === 'E') return 'safe'
  return 'open'
}

// Draws a board. The current cell is outlined, its active neighbours are dashed, and border cells have a thick edge.
function Board({ board, marks, label }) {
  if (!board?.length) return <p><em>The board is empty.</em></p>
  const rows = board.length
  const cols = board[0].length
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${cols}, 34px)`, gap: 3 }}>
      {board.flatMap((row, r) => row.map((value, c) => {
        const current = same(marks.current, [r, c])
        const neighbor = inList(marks.neighbors, r, c)
        const border = r === 0 || r === rows - 1 || c === 0 || c === cols - 1
        const kind = kindOf(value, r, c, marks)
        return <span key={`${r}-${c}`} title={`(${r}, ${c})`} style={{
          width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'monospace', borderRadius: 6, boxSizing: 'border-box',
          border: border ? '2px solid var(--text)' : '1px solid var(--border)',
          boxShadow: current ? '0 0 0 3px var(--primary)' : 'none',
          outline: neighbor ? '2px dashed var(--primary)' : undefined,
          outlineOffset: neighbor ? 2 : undefined,
          ...CELL_KIND[kind],
        }}>{value}</span>
      }))}
    </div>
  </figure>
}

function Legend() {
  return <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: '0.85em' }}>
    {LEGEND.map(([kind, text]) => <li key={kind} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <span style={{ width: 14, height: 14, borderRadius: 3, display: 'inline-block', ...CELL_KIND[kind] }} />
      {text}
    </li>)}
  </ul>
}

function Outcome({ run }) {
  const captured = finalMarks(run).captured.length
  const total = run.initialBoard.flat().filter(v => v === 'O').length
  return <>
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      <Board board={run.initialBoard} marks={{ current: null, neighbors: [], captured: [], restored: [] }} label="Starting board" />
      <Board board={run.finalBoard} marks={finalMarks(run)} label="Final board" />
    </div>
    <Legend />
    <p>For the current input, <output>{captured}</output> of the {total} O cells are enclosed and flip to X. The rest stay O because they connect to the border.</p>
  </>
}

// Picks a frame from the run, falling back to the authored sample if the run never reaches it.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { frame: own, run }
  const sample = traceFor(SAMPLE_INPUT)
  return { frame: sample.frames.find(test), run: sample }
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      <Board board={sample.initialBoard} marks={{ current: null, neighbors: [], captured: [], restored: [] }} label="Example starting board" />
      <Board board={sample.finalBoard} marks={finalMarks(sample)} label="Example final board" />
    </div>
    <p>Result for this example: <output>{sample.finalBoard.map(row => row.join('')).join(' / ')}</output></p>
  </section>
}

// Shows the same trace frames the implementation scenes list, one board per frame.
function FrameList({ run, filter, text }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <Board board={frame.board} marks={marksOf(frame)} label={`Board after step ${index + 1}`} />
  </li>)}</ol>
}

function beatsFor(scene, run) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return beatsFor(scene, run)
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id]

  if (IMPLEMENTATION_FILTERS[id]) {
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameList run={run} filter={IMPLEMENTATION_FILTERS[id]} />
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{text}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-four-directions') {
    const sample = traceFor(DIAGONAL_INPUT)
    return <>
      <p>{text}</p>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        <Board board={sample.initialBoard} marks={{ current: null, neighbors: [], captured: [], restored: [] }} label="Diagonal example starting board" />
        <Board board={sample.finalBoard} marks={finalMarks(sample)} label="Diagonal example final board" />
      </div>
    </>
  }

  if (id === 'req-border-escape') return <>
    <p>{text}</p>
    <Board board={run.initialBoard} marks={{ current: null, neighbors: [], captured: [], restored: [] }} label="Starting board with border" />
    <p>Cells with a thick edge are on the border. Every O on those cells is kept.</p>
  </>

  if (id === 'intuition-flood-from-border' || id === 'intuition-mark-then-decide') {
    const test = id === 'intuition-flood-from-border'
      ? f => f.action === 'border-start'
      : f => f.action === 'sweep-start'
    const { frame, run: source } = pickFrame(run, test)
    return <>
      <p>{text}</p>
      {frame ? <>
        <p>{frame.message}</p>
        <Board board={frame.board} marks={marksOf(frame)} label="Board at this step" />
        {source !== run && <p><em>This picture uses an authored sample because the current input never reaches this step.</em></p>}
      </> : <p>This step does not run for the current input.</p>}
      <Legend />
    </>
  }

  if (id === 'chosen-strategy') {
    const stats = run.frames.at(-1)?.stats ?? {}
    return <>
      <p>{text}</p>
      <Outcome run={run} />
      <p>The final frame counts <output>{stats.capturedCount ?? 0}</output> captured and <output>{stats.restoredCount ?? 0}</output> restored cells.</p>
    </>
  }

  return <p>{text ?? scene.title}</p>
}
