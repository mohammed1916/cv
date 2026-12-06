// Scenes for the guided story. Every board is drawn from the trace frames of the current run, or from an authored example.
import { buildTrace } from './algorithm.js'

// Each scene has an id and a title. Implementation scenes take one beat per trace frame of their phase.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'rule-one-queen-per-row', title: 'One queen per row' },
  { id: 'rule-attacks', title: 'What a queen attacks' },
  { id: 'edge-one-square', title: 'Board of size one' },
  { id: 'edge-no-solution', title: 'Board of size two' },
  { id: 'impl-init', title: 'Setup' },
  { id: 'impl-check', title: 'Check a square' },
  { id: 'impl-skip', title: 'Skip an attacked square' },
  { id: 'impl-place', title: 'Place a queen' },
  { id: 'impl-remove', title: 'Take the queen back' },
  { id: 'impl-solution', title: 'Count a full board' },
  { id: 'impl-done', title: 'Result' },
]

// Authored teaching boards. Written for this page, not copied from any problem statement.
// A 4 by 4 board with a queen in every row and no two attacking each other.
const SAMPLE_SOLVED = [
  ['.', 'Q', '.', '.'],
  ['.', '.', '.', 'Q'],
  ['Q', '.', '.', '.'],
  ['.', '.', 'Q', '.'],
]
// A 4 by 4 board with one queen in the top row. Its column and both diagonals are attacked.
const SAMPLE_ONE_QUEEN = [
  ['.', 'Q', '.', '.'],
  ['.', '.', '.', '.'],
  ['.', '.', '.', '.'],
  ['.', '.', '.', '.'],
]

const IMPLEMENTATION_PHASE = {
  'impl-init': 'init',
  'impl-check': 'check',
  'impl-skip': 'skip',
  'impl-place': 'place',
  'impl-remove': 'remove',
  'impl-solution': 'solution',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is one number n, the board size. The output is how many ways n queens can stand on an n by n board with no two attacking each other.',
  'expected-answer': 'For the current input, the answer is the count shown below. The steps that follow show how the search reaches that count.',
  'rule-one-queen-per-row': 'Every full placement has exactly one queen in each row. The search therefore places queens row by row, and only needs to choose a column for the current row.',
  'rule-attacks': 'A queen attacks its whole column and both diagonals. A square is safe only when none of those lines holds an earlier queen. The board below marks the squares a single queen blocks.',
  'edge-one-square': 'A board of size one has one square, and one queen fits on it. That is one solution, so the answer is 1.',
  'edge-no-solution': 'On a board of size two, any queen blocks every square in the next row. The search reaches a dead end on each try, so no full placement exists and the answer is 0.',
  'impl-init': 'Start with an empty board and a count of zero. No queen is placed yet, so no square is attacked.',
  'impl-check': 'Each square in the row is tested before a queen goes there. The column and both diagonals must be free of queens.',
  'impl-skip': 'This square is attacked by an earlier queen, so no queen goes here and the next column is tried.',
  'impl-place': 'The square is safe, so a queen is placed. The search then moves to the next row with this queen in place.',
  'impl-remove': 'Every placement below this square has been explored. The queen is taken back so the next column can be tried.',
  'impl-solution': 'The search reached the row after the last one, so every row holds a queen. That full board is counted, and the board itself is not stored.',
  'impl-done': 'Every column in every row has been tried, so the search is finished and the count is the answer.',
}

const EDGE_SIZE = { 'edge-one-square': 1, 'edge-no-solution': 2 }

// Queens are the squares marked Q. Each is a list of [row, col].
function queensOf(board) {
  const queens = []
  board.forEach((cells, r) => cells.forEach((cell, c) => { if (cell === 'Q') queens.push([r, c]) }))
  return queens
}

// Squares attacked by at least one queen on the board, excluding the queens themselves.
function attackedSquares(board) {
  const queens = queensOf(board)
  const set = new Set()
  board.forEach((cells, r) => cells.forEach((cell, c) => {
    if (cell === 'Q') return
    if (queens.some(([qr, qc]) => qc === c || qr - qc === r - c || qr + qc === r + c)) set.add(`${r},${c}`)
  }))
  return set
}

// Names the line that blocks a square, using the same column and diagonal rules as the code.
function blockerText(board, row, col) {
  const queens = queensOf(board)
  const byCol = queens.find(([, qc]) => qc === col)
  if (byCol) return `column ${col} already has a queen at (${byCol[0]},${byCol[1]})`
  const byDiag = queens.find(([qr, qc]) => qr - qc === row - col)
  if (byDiag) return `the diagonal row minus col is ${row - col}, shared with the queen at (${byDiag[0]},${byDiag[1]})`
  const byAnti = queens.find(([qr, qc]) => qr + qc === row + col)
  if (byAnti) return `the diagonal row plus col is ${row + col}, shared with the queen at (${byAnti[0]},${byAnti[1]})`
  return 'no queen shares its column or diagonals'
}

// A board drawn cell by cell. The active square has a border, and attacked empty squares are shaded.
function BoardView({ board, row = -1, col = -1, label }) {
  const n = board.length
  const attacked = attackedSquares(board)
  return <div aria-label={label} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${n}, 30px)`, gap: 3, margin: '8px 0' }}>
    {board.flatMap((cells, r) => cells.map((cell, c) => {
      const isQueen = cell === 'Q'
      const isActive = r === row && c === col
      const hit = !isQueen && attacked.has(`${r},${c}`)
      return <span key={`${r}-${c}`} aria-label={`row ${r}, col ${c}${isQueen ? ', queen' : hit ? ', attacked' : ''}`} style={{
        width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4,
        border: isActive ? '2px solid var(--primary)' : '1px solid var(--border)',
        background: isQueen ? 'var(--primary)' : hit ? 'var(--surface2)' : 'var(--surface)',
        color: isQueen ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: hit ? 0.7 : 1,
      }}>{isQueen ? '♛' : ''}</span>
    }))}
  </div>
}

// The three sets the code keeps: columns and the two diagonal families, read from the queens on the board.
function SetsView({ board }) {
  const queens = queensOf(board)
  const cols = queens.map(([, c]) => c)
  const diag1 = queens.map(([r, c]) => r - c)
  const diag2 = queens.map(([r, c]) => r + c)
  const show = values => values.length ? values.join(', ') : 'none'
  return <dl aria-label="Sets of used lines" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2px 10px', margin: '6px 0' }}>
    <dt>cols</dt><dd style={{ margin: 0, fontFamily: 'monospace' }}>{show(cols)}</dd>
    <dt>diag1 (row minus col)</dt><dd style={{ margin: 0, fontFamily: 'monospace' }}>{show(diag1)}</dd>
    <dt>diag2 (row plus col)</dt><dd style={{ margin: 0, fontFamily: 'monospace' }}>{show(diag2)}</dd>
  </dl>
}

// One implementation beat: the board after this frame, with the sets and the decision for the square.
function FrameView({ frame, n }) {
  const board = frame.boardRef ?? Array.from({ length: n }, () => Array(n).fill('.'))
  const checking = frame.phase === 'check' || frame.phase === 'skip' || frame.phase === 'place' || frame.phase === 'remove'
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'start' }}>
    <BoardView board={board} row={frame.row} col={frame.col} label={`Board after step: ${frame.message}`} />
    <SetsView board={board} />
    {checking && frame.row >= 0 && frame.col >= 0 && <p><small>
      {frame.phase === 'skip' ? 'Blocked: ' : 'Square check: '}
      {`(${frame.row},${frame.col}) — ${blockerText(board, frame.row, frame.col)}.`}
    </small></p>}
    {frame.compare && <output aria-label="Full board test">{`row ${frame.compare.left.value} = n ${frame.compare.right.value}, so every row holds a queen`}</output>}
  </div>
}

// Replays the run to a sample board size. Used by the authored edge scenes.
function sampleRun(n) {
  return buildTrace(n)
}

// The last frame of a phase is the most complete board of that phase for a sample run.
function pickFrame(run, phase) {
  const frames = run.frames.filter(frame => frame.phase === phase && frame.boardRef)
  return frames[frames.length - 1]
}

// Narrates and draws one beat. A beat is { title, narration, frame? } from getLearningSteps.
export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const n = run?.input ?? 0

  if (IMPLEMENTATION_PHASE[id]) {
    if (!beat?.frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{beat.narration}</p>
      <FrameView frame={beat.frame} n={n} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{TEXT[id]}</p>
    <p>Input here: <output>n = {n}</output></p>
    {run && <BoardView board={Array.from({ length: n }, () => Array(n).fill('.'))} label="Empty board for this input" />}
  </>

  if (id === 'expected-answer') return <>
    <p>{TEXT[id]}</p>
    <p>Count for n = {n}: <output>{run?.result ?? 0}</output></p>
  </>

  if (id === 'rule-one-queen-per-row') return <>
    <p>{TEXT[id]}</p>
    <BoardView board={SAMPLE_SOLVED} label="Authored full placement" />
    <p><small>Each row above holds exactly one queen.</small></p>
  </>

  if (id === 'rule-attacks') return <>
    <p>{TEXT[id]}</p>
    <BoardView board={SAMPLE_ONE_QUEEN} label="Authored single queen" />
    <SetsView board={SAMPLE_ONE_QUEEN} />
  </>

  if (EDGE_SIZE[id]) {
    const sample = sampleRun(EDGE_SIZE[id])
    const shown = pickFrame(sample, 'solution') ?? pickFrame(sample, 'skip') ?? sample.frames.at(-1)
    return <>
      <p>{TEXT[id]}</p>
      <p>Result for this board: <output>{sample.result}</output></p>
      {shown?.boardRef && <BoardView board={shown.boardRef} row={shown.row} col={shown.col} label="Sample board" />}
    </>
  }

  return <>
    <p>{beat?.narration ?? TEXT[id] ?? scene.title}</p>
  </>
}

// Scene list for the guided story. Each beat carries the trace frame it draws.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({
      title: scene.title,
      narration: `${frame.why ?? ''} ${frame.message ?? ''}`.trim(),
      frame,
    }))
  }
  if (EDGE_SIZE[scene.id]) {
    const sample = sampleRun(EDGE_SIZE[scene.id])
    return [{ title: scene.title, narration: TEXT[scene.id], sample: { n: EDGE_SIZE[scene.id], result: sample.result } }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
