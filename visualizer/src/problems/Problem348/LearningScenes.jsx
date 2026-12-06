// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Scene list in story order. The shared wiring reads this list; the ids are local to this problem.
export const SCENES = [
  { id: 'input-output', title: 'Input and output', stage: 'problem' },
  { id: 'expected-answer', title: 'Expected answer', stage: 'problem' },
  { id: 'req-signed-counts', title: 'Signed line counts', stage: 'requirements' },
  { id: 'req-cell-lines', title: 'Lines through one cell', stage: 'requirements' },
  { id: 'impl-start', title: 'Start: zero counters', stage: 'implementation' },
  { id: 'impl-mark', title: 'Mark the cell', stage: 'implementation' },
  { id: 'impl-diagonal', title: 'Diagonal counters', stage: 'implementation' },
  { id: 'impl-check', title: 'Check for a full line', stage: 'implementation' },
  { id: 'impl-return', title: 'Return the winner', stage: 'implementation' },
  { id: 'edge-one-move', title: 'Edge: one move', stage: 'edge' },
  { id: 'edge-mixed-line', title: 'Edge: mixed line does not win', stage: 'edge' },
  { id: 'edge-full-row', title: 'Edge: full row', stage: 'edge' },
  { id: 'edge-anti-diagonal', title: 'Edge: anti-diagonal', stage: 'edge' },
  { id: 'edge-no-winner', title: 'Edge: no winner', stage: 'edge' },
  { id: 'intuition-local-check', title: 'Only the played cell changes', stage: 'intuition' },
  { id: 'chosen-strategy', title: 'Chosen strategy', stage: 'intuition' },
  { id: 'alt-scan-board', title: 'Alternative: scan the board', stage: 'intuition' },
]

const SCENE_TEXT = {
  'input-output': 'The input gives the board size n and a list of moves. Each move is a row, a column and the player, 1 or 2. For each move the answer is 0 when the game goes on, or the player number when that move completes a line.',
  'expected-answer': 'The answer has one value per move. A value of 0 means no winner yet. A player number means that move finished a full row, column or diagonal for that player.',
  'req-signed-counts': 'Player 1 adds +1 to a line and player 2 adds -1. A line can only reach +n or -n when every mark on it belongs to one player. A mixed line stays between the two, so it can never be a false win.',
  'req-cell-lines': 'A cell belongs to exactly one row and one column. It also belongs to the main diagonal when row equals column, and to the anti-diagonal when row plus column equals n minus 1. Only these lines need to change after a move.',
  'impl-start': 'Before any move, every row, column and diagonal counter is zero. The counters are kept in arrays, so a line is found by its index.',
  'impl-mark': 'The mark is placed on the board, and the row and column counters of that cell move by the player sign.',
  'impl-diagonal': 'A cell on a diagonal also moves that diagonal counter. A cell on both diagonals moves both counters.',
  'impl-check': 'After the update, only the lines through the played cell are checked. Each line is compared with n in absolute value, so the check takes constant time.',
  'impl-return': 'If a checked line is complete, the function returns the mover. Otherwise it returns 0 and the game goes on.',
  'edge-one-move': 'One move cannot fill a line when n is at least 2. Only the counters of that cell change, and the answer is 0.',
  'edge-mixed-line': 'Here the first row has X, O, X. Its counter is +1, not +3, so the row is not complete. The mixed marks cancel and never look like a win.',
  'edge-full-row': 'Here player 1 fills row 1. The row counter reaches +3 on the last move, and that move returns player 1. Earlier moves return 0.',
  'edge-anti-diagonal': 'Here player 1 fills the anti-diagonal. Its counter reaches +3 on the last move, so that move returns 1. The row and column of that move do not complete.',
  'edge-no-winner': 'Here neither player fills any line. Every counter stays below n in absolute value, so every answer is 0.',
  'intuition-local-check': 'A move changes at most four counters: one row, one column and up to two diagonals. Nothing else on the board needs to be re-read to decide the winner.',
  'chosen-strategy': 'The counter method updates at most four numbers per move and checks the same lines. It uses O(n) space for the counters and O(1) time per move.',
  'alt-scan-board': 'A simpler method re-reads the whole board after each move. That gives the same answers, but each move costs n times n reads instead of a few counter updates.',
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40,
  fontFamily: 'monospace', fontWeight: 700, border: '1px solid var(--border)', borderRadius: 6,
}
const MARK = { 0: '', 1: 'X', 2: 'O' }

// The board drawn from a snapshot. active is the played cell; onLine marks cells to highlight.
function Board({ n, board, active = null, onLine = null, label }) {
  const cells = board ?? Array.from({ length: n }, () => Array(n).fill(0))
  return <div aria-label={label} style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 40px)`, gap: 4, margin: '8px 0', width: 'fit-content' }}>
    {cells.flatMap((row, r) => row.map((value, c) => {
      const hot = active && active[0] === r && active[1] === c
      const lit = !hot && onLine && onLine(r, c)
      return <span key={`${r}-${c}`} style={{
        ...CELL,
        background: hot ? 'var(--primary)' : lit ? 'var(--surface-alt, #eef2ff)' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{MARK[value]}</span>
    }))}
  </div>
}

// Each counter chip shows its value. A chip is highlighted when the line is complete (absolute value n).
function Counters({ frame }) {
  const chip = (name, value) => {
    const full = Math.abs(value) === frame.n
    return <span key={name} style={{
      fontFamily: 'monospace', padding: '2px 6px', margin: 2, borderRadius: 4, border: '1px solid var(--border)',
      background: full ? 'var(--primary)' : 'var(--surface)', color: full ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{name} {value > 0 ? `+${value}` : value}</span>
  }
  return <div aria-label="Line counts" style={{ margin: '6px 0' }}>
    {frame.rows.map((v, i) => chip(`row ${i}`, v))}
    {frame.cols.map((v, i) => chip(`col ${i}`, v))}
    {chip('diagonal', frame.diag)}
    {chip('anti', frame.anti)}
  </div>
}

// One trace frame: the explanation, the board, the counters and, for the check, the comparison.
function FrameView({ frame }) {
  const onLine = (r, c) => frame.active && (r === frame.active[0] || c === frame.active[1]
    || (r === c) || (r + c === frame.n - 1))
  return <>
    <p>{frame.why}</p>
    <Board n={frame.n} board={frame.board} active={frame.active} onLine={onLine} label="Board after this step" />
    <Counters frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} is <output>{frame.compare.left.value}</output>, compared with the board size <output>{frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
  </>
}

// Authored sample runs for scenes that need an input the user's run may not reach.
function sampleRun(json) {
  return buildTrace(parseInput(json))
}

// The last frame that shows a winner, or the final frame when nobody wins.
function resultFrame(run) {
  return run.frames.find(frame => frame.winner) ?? run.frames[run.frames.length - 1]
}

const IMPLEMENTATION = {
  'impl-start': { test: frame => frame.phase === 'init' },
  'impl-mark': { test: frame => frame.phase === 'mark' },
  'impl-diagonal': { test: frame => frame.phase === 'diagonal' },
  'impl-check': { test: frame => frame.phase === 'check' },
  'impl-return': { test: frame => frame.phase === 'return' || (frame.phase === 'check' && frame.winner > 0) },
}

const EDGE_INPUTS = {
  'edge-one-move': '{"n":2,"moves":[[0,0,1]]}',
  'edge-mixed-line': '{"n":3,"moves":[[0,0,1],[0,1,2],[0,2,1]]}',
  'edge-full-row': '{"n":3,"moves":[[1,0,1],[0,0,2],[1,1,1],[0,1,2],[1,2,1]]}',
  'edge-anti-diagonal': '{"n":3,"moves":[[0,2,1],[0,0,2],[1,1,1],[1,0,2],[2,0,1]]}',
  'edge-no-winner': '{"n":3,"moves":[[0,0,1],[1,1,2],[0,1,1],[2,2,2],[1,2,1]]}',
}

// Narration and frames for one scene. Implementation scenes list the matching trace frames.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    return run.frames.filter(impl.test).map(frame => ({ title: scene.title, narration: frame.message, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function Outcome({ run }) {
  return <>
    <ol>{run.input.moves.map((move, index) => <li key={index}>
      Move {index + 1}: player {move[2]} at row {move[0]}, column {move[1]} returns <output>{run.result[index]}</output>
    </li>)}</ol>
  </>
}

function EdgeExample({ id }) {
  const sample = sampleRun(EDGE_INPUTS[id])
  const frame = resultFrame(sample)
  return <section aria-label="Edge example">
    <p>Board size {sample.input.n}, moves {sample.input.moves.length}. Answers: <output>{sample.result.join(', ')}</output>.</p>
    <Board n={frame.n} board={frame.board} active={frame.active} label="Board for this example" />
    <Counters frame={frame} />
  </section>
}

function CostComparison({ run }) {
  const n = run.input.n
  const moves = run.input.moves.length
  return <p>
    This run has {moves} moves on a {n} x {n} board. Re-reading the whole board after each move costs <output>{moves * n * n}</output> cell reads.
    The counter method changes at most four counters per move, which is <output>{moves * 4}</output> updates at most.
  </p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION[id]) {
    const steps = getLearningSteps({ scene, run })
    if (!steps.length) return <p>This step does not run for the current input.</p>
    return <ol>{steps.map((step, index) => <li key={index}><FrameView frame={step.frame} /></li>)}</ol>
  }

  if (EDGE_INPUTS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-signed-counts') {
    const demo = sampleRun('{"n":3,"moves":[[0,0,1],[0,1,2],[0,2,1]]}')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameView frame={demo.frames[demo.frames.length - 1]} />
    </>
  }

  if (id === 'req-cell-lines') {
    const n = 3
    const cell = [1, 1]
    const onLine = (r, c) => r === cell[0] || c === cell[1] || r === c || r + c === n - 1
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Board n={n} active={cell} onLine={onLine} label="Lines through the centre cell" />
      <p>The highlighted cells are the row, column and both diagonals through the centre cell.</p>
    </>
  }

  if (id === 'intuition-local-check' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CostComparison run={run} />
  </>

  if (id === 'alt-scan-board') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CostComparison run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
