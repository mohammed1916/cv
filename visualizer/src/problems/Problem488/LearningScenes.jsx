// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is an object with a board string and a hand string, using the letters R, Y, B, G and W. The output is the fewest balls that must be inserted from the hand to clear the whole board, or -1 when no order of insertions clears it.',
  'expected-answer': 'The answer is the smallest number of insertions along any order that empties the row. Each insertion uses one ball from the hand, so the count is also the number of shots. If the hand runs out first, that branch does not count.',
  'req-gap-choice': 'A ball can go into any gap of the row, including both ends, so a row of n balls has n + 1 gaps. At each gap the solver also tries every distinct color still in the hand. Trying all of them is what makes the search complete.',
  'req-collapse-rule': 'When three or more equal balls are touching, they vanish at once. The balls on either side then touch each other, and if they match a run of three or more, that run vanishes too. The collapse repeats until no such run is left.',
  'req-repeat-collapse': 'One shot can clear more than one run. The steps below come from one insertion: the first run disappears, then the balls that touch it form a new run, which also disappears.',
  'req-hand-colors': 'The hand is sorted, so equal colors sit together. The solver loops over distinct colors only, which skips duplicate branches. Removing one ball of a color from the hand leaves the rest of the hand for later shots.',
  'edge-two-shots': 'The board RR needs one R. Inserting R at the front makes RRR, which clears at once, leaving an empty row. The empty row returns 0 more shots, so the answer is 1.',
  'edge-chain': 'In RRBBRR, a single B inserted between the two pairs makes a run of three B balls. Those vanish, the two R pairs join, and the four R balls clear in a second collapse. One shot clears the board, so the answer is 1.',
  'edge-impossible': 'In RB with the hand G, no insertion makes a run of three, so nothing collapses. The hand then empties while balls remain, and the branch returns -1. The answer for the board is -1.',
  'impl-start': 'The solver sorts the hand and starts with the whole board. Nothing has been tried yet, so the search begins at the top level.',
  'impl-state': 'Each call receives a row and the balls still in hand. The call first checks whether the row is empty, then whether the hand is empty.',
  'impl-base': 'An empty row needs no more shots, so the branch returns 0. An empty hand with balls left cannot finish, so the branch returns -1.',
  'impl-memo': 'If this row and hand were already solved, the stored answer is returned. This avoids repeating a search that has the same outcome.',
  'impl-choose': 'For each gap and each distinct color, the solver inserts that ball into the row. The highlighted ball is the new one.',
  'impl-collapse': 'The inserted ball may complete a run. Each run of three or more is removed, and the loop repeats on the new row until nothing is left to remove.',
  'impl-record': 'The rest of the game is solved with the remaining balls. Its answer plus this shot gives the cost of this insertion, which is compared with the best so far.',
  'impl-store': 'All gaps and colors have been tried, so the best cost is final for this row and hand. It is stored in the memo before returning.',
  'impl-done': 'The top-level call has returned, so the answer is final. It is the fewest shots, or -1 when no order clears the board.',
  'intuition-memo': 'Different insertion orders often reach the same row with the same balls. The memo key is the pair (row, hand), so each such state is solved once. Without it the same states would be searched again and again.',
  'alt-brute-force': 'A plain search tries every order of insertions without remembering states. It gives the same answer on small boards, but repeated states make it much slower. The memo is what keeps the search practical.',
  'chosen-strategy': 'The solver is a depth-first search over insertions with a memo on (row, hand). It tries every gap and color, collapses runs after each insertion, and keeps the minimum. The time grows with the number of distinct states, which the memo keeps down.',
}

// Implementation scenes show the trace frames that match one phase of the code.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-state': frame => frame.phase === 'state',
  'impl-base': frame => frame.phase === 'base',
  'impl-memo': frame => frame.phase === 'memo',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-collapse': frame => frame.phase === 'collapse',
  'impl-record': frame => frame.phase === 'record',
  'impl-store': frame => frame.phase === 'store',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Read the board and the sorted hand.',
  'impl-state': 'Enter solve(row, balls) and check the base cases.',
  'impl-base': 'Return the base answer for this branch.',
  'impl-memo': 'Reuse the stored answer for this state.',
  'impl-choose': 'Insert one ball of a hand color into one gap.',
  'impl-collapse': 'Remove a run of three or more equal balls.',
  'impl-record': 'Add one shot to the child answer and compare it with the best.',
  'impl-store': 'Store the best answer for this state.',
  'impl-done': 'Return the final answer.',
}

// Authored inputs for the edge scenes. Each one is run through the same solver.
const EDGE_EXAMPLES = {
  'edge-two-shots': { input: '{"board":"RR","hand":"R"}', label: 'Two balls: one insertion completes a run' },
  'edge-chain': { input: '{"board":"RRBBRR","hand":"B"}', label: 'One insertion starts a chain collapse' },
  'edge-impossible': { input: '{"board":"RB","hand":"G"}', label: 'The hand has no useful color' },
}

const sampleRun = text => buildTrace(parseInput(text))

const BALL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 30, borderRadius: '50%',
  border: '2px solid var(--border)', fontFamily: 'monospace', fontWeight: 700, color: '#111827',
}
const BALL_COLOR = { R: '#ef4444', Y: '#facc15', B: '#3b82f6', G: '#22c55e', W: '#e5e7eb' }

// The row of balls. The new ball is outlined, and a run being removed is struck through.
function BallRow({ row, insertedAt = null, removed = null, label = 'Board row' }) {
  const balls = [...(row ?? '')]
  if (!balls.length) return <p><em>The row is empty: the board is cleared.</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {balls.map((color, index) => {
      const gone = removed && index >= removed.start && index < removed.end
      const isNew = insertedAt === index
      return <span key={index} style={{
        ...BALL, background: BALL_COLOR[color] ?? '#e5e7eb',
        outline: isNew ? '3px solid var(--primary)' : 'none', outlineOffset: 1,
        opacity: gone ? 0.35 : 1, textDecoration: gone ? 'line-through' : 'none',
      }}>{color}</span>
    })}
  </div>
}

// The hand that is still to play, sorted as the solver sees it.
function HandLine({ balls }) {
  return <p>Hand still to play: <output>{balls || 'none'}</output></p>
}

// One frame of the trace, drawn with its row, hand and explanation.
function FrameView({ frame }) {
  const insertedAt = frame.phase === 'choose' ? frame.position : null
  const removed = frame.phase === 'collapse' ? frame.removed : null
  return <>
    <BallRow row={frame.row} insertedAt={insertedAt} removed={removed} />
    {frame.phase !== 'done' && <HandLine balls={frame.balls} />}
    <p>{frame.why}</p>
    {frame.compare && <p>
      {frame.compare.left.label}: <output>{frame.compare.left.value}</output>, {frame.compare.right.label}: <output>{frame.compare.right.value}</output>. {frame.compare.verdict}
    </p>}
  </>
}

// The final board, its hand and the answer for the given run.
function Outcome({ run }) {
  return <>
    <BallRow row={run.input.board} label="Starting board" />
    <HandLine balls={[...run.input.hand].sort().join('')} />
    <p>Result for the current input: <output>{run.result === -1 ? '-1 (cannot be cleared)' : String(run.result)}</output></p>
  </>
}

// Shows the first collapse group: every removal that follows one insertion, in order.
function CollapseChain({ run }) {
  const first = run.frames.find(frame => frame.phase === 'collapse')
  if (!first) return <p><em>No run forms for this input.</em></p>
  const group = run.frames.filter(frame => frame.phase === 'collapse' && frame.position === first.position && frame.color === first.color)
  return <ol>{group.map((frame, index) => <li key={index}>
    <BallRow row={frame.row} removed={frame.removed} label={`Collapse step ${index + 1}`} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  if (!example) return null
  const sample = sampleRun(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <Outcome run={sample} />
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameView frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-gap-choice') {
    const choice = run.frames.find(frame => frame.phase === 'choose')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {choice ? <FrameView frame={choice} /> : <p>This input has no insertion to show.</p>}
    </>
  }

  if (id === 'req-collapse-rule' || id === 'req-repeat-collapse') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CollapseChain run={id === 'req-repeat-collapse' ? sampleRun(EDGE_EXAMPLES['edge-chain'].input) : run} />
  </>

  if (id === 'req-hand-colors') {
    const state = run.frames.find(frame => frame.phase === 'state')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <HandLine balls={run.input.hand.split('').sort().join('')} />
      <p>Distinct colors tried at each gap: <output>{[...new Set(run.input.hand)].sort().join(', ')}</output></p>
      {state && <p>At the top level the balls are <output>{state.balls}</output>.</p>}
    </>
  }

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

// Each scene gets one step with its narration. Implementation scenes get one step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
