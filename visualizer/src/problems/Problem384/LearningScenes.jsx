// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Narration for every scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an array of distinct integers. The object must return a random permutation of that array, and it must be able to restore the original order later. Each call to shuffle may return a different order.',
  'expected-answer': 'The answer is any rearrangement of the same values. Every rearrangement must be possible, and each one should be equally likely. The reset call returns the original order, not a shuffled one.',
  'req-permutation': 'A shuffle only moves values around. The sorted values before and after must match, so no value is lost or copied. The check below compares the two multisets.',
  'req-every-order': 'Each run of the random draws picks one order. For three values there are 3 times 2 times 1 equally likely draw sequences, and each one gives a different order. Each order therefore has probability one sixth.',
  'req-reset': 'The original order is saved before any swap. Reset copies that saved array back into the working array, so later shuffles start from the same order.',
  'edge-single-value': 'With one value there is nothing to swap. The loop never starts, and the array is returned as it is.',
  'edge-empty': 'An empty array has no positions, so the loop does not run and the result is empty. This is the boundary case for the saved copy.',
  'edge-two-values': 'With two values the loop runs once, at i equal to 1. The random index j is either 0 or 1, so the order is either kept or swapped.',
  'edge-self-swap': 'Sometimes the random index j equals i. The swap then exchanges a value with itself, nothing moves, and position i is still marked final. This is correct and keeps every order equally likely.',
  'intuition-fill-from-end': 'Walking from the last index down means position i can take a value from 0 to i. Each step fixes one position and leaves a smaller pool for the next one. Once a position is final, no later step touches it.',
  'impl-start': 'Start by copying the input twice: one copy keeps the original order and one copy will be shuffled.',
  'impl-loop': 'Set i to the next position from the end. Positions after i are already final, so the loop only works on positions 0 to i.',
  'impl-pick': 'Draw j uniformly from 0 to i, including i. The draw is the only random choice in each step.',
  'impl-swap': 'Swap array[i] with array[j]. Position i now holds its final value, so the next step looks one position lower.',
  'impl-done': 'The loop has filled every position, and position 0 was the last value left. The working copy is the shuffled result.',
  'chosen-strategy': 'Fisher-Yates walks from the end, draws one random index per position, and swaps once. It takes O(n) time per shuffle and O(n) extra space for the saved original copy. Each swap uses one random draw.',
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  final: { background: '#dcfce7', borderColor: '#86efac', color: '#166534' },
  i: { background: '#dbeafe', borderColor: '#2563eb', color: '#1e3a8a', fontWeight: 700 },
  j: { background: '#fef3c7', borderColor: '#f59e0b', color: '#92400e', fontWeight: 700 },
  pool: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  dim: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

// Authored inputs for the edge scenes. They are not statement examples.
const EDGE_INPUTS = {
  single: '[7]',
  empty: '[]',
  two: '[5,8]',
}
const SELF_SWAP_CANDIDATES = ['[6,1,9,4,3]', '[2,7,5,8,1,6]', '[3,9,4,1,7,2,8,5]']
const ORDER_SAMPLE = [4, 9, 2]

// The state of each position in one frame: the i and j being used, the final tail, and the rest.
function frameStates(frame) {
  const n = frame.array.length
  return Array.from({ length: n }, (_, index) => {
    if (frame.phase === 'complete') return 'final'
    if (index === frame.i) return 'i'
    if (index === frame.j) return frame.j === frame.i ? 'i' : 'j'
    if (index >= frame.lockedFrom) return 'final'
    return 'kept'
  })
}

// A row of values. Each cell has a state (its colour) and its index underneath.
function ValueRow({ label, values, states = [], captions = [] }) {
  if (!values.length) return <p><em>the array is empty</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {values.map((value, index) => <span key={index} style={{ ...CELL.base, ...CELL[states[index] ?? 'kept'] }}>
      <span>{value}</span>
      <small style={{ fontSize: '0.7em' }}>{captions[index] ?? index}</small>
    </span>)}
  </div>
}

// Every ordering that the draws can produce for a short sample, with the probability of each.
function enumerateOrders(values) {
  const orders = []
  const walk = (array, i, draws) => {
    if (i < 1) {
      orders.push({ result: array, draws })
      return
    }
    for (let j = 0; j <= i; j++) {
      const next = [...array]
      ;[next[i], next[j]] = [next[j], next[i]]
      walk(next, i - 1, [...draws, j])
    }
  }
  walk([...values], values.length - 1, [])
  return orders
}

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run instead.
function pickFrame(run, test, fallbackInputs) {
  const own = run?.frames.find(test)
  if (own) return { frame: own, values: run.input }
  for (const text of fallbackInputs) {
    const sample = buildTrace(parseInput(text))
    const frame = sample.frames.find(test)
    if (frame) return { frame, values: sample.input }
  }
  return { frame: null, values: [] }
}

function Result({ run }) {
  if (!run) return null
  return <>
    <ValueRow label="Original order" values={run.input} captions={run.input.map(() => 'kept')} />
    <ValueRow label="Shuffled result" values={run.result} captions={run.result.map(() => 'out')} states={run.result.map(() => 'final')} />
  </>
}

function PermutationCheck({ run }) {
  if (!run) return null
  const sortNumbers = values => [...values].sort((a, b) => a - b)
  const same = JSON.stringify(sortNumbers(run.input)) === JSON.stringify(sortNumbers(run.result))
  return <>
    <ValueRow label="Sorted original" values={sortNumbers(run.input)} captions={run.input.map(() => '')} />
    <ValueRow label="Sorted result" values={sortNumbers(run.result)} captions={run.result.map(() => '')} />
    <p>{same ? 'The two sorted rows match, so the shuffle is a permutation.' : 'The rows differ, which should never happen.'}</p>
  </>
}

// For three values, lists all six possible results. Each draw sequence gives one of them.
function AllOrders() {
  const orders = enumerateOrders(ORDER_SAMPLE)
  const distinct = new Set(orders.map(order => order.result.join(','))).size
  return <>
    <ol>{orders.map((order, k) => <li key={k}>
      <ValueRow label={`Order ${k + 1}`} values={order.result} captions={order.result.map(() => '')} />
      <small>draws j = {order.draws.join(', ')}, probability 1/{orders.length}</small>
    </li>)}</ol>
    <p>{orders.length} draw sequences give {distinct} different orders, so each order is equally likely.</p>
  </>
}

// Shows the saved original next to a shuffled copy. Reset copies the first row back.
function ResetDemo({ run }) {
  const values = run?.input ?? [4, 9, 2]
  const shuffled = run?.result ?? [2, 4, 9]
  return <>
    <ValueRow label="Saved original" values={values} captions={values.map(() => 'saved')} />
    <ValueRow label="Working copy after shuffle" values={shuffled} captions={shuffled.map(() => 'work')} states={shuffled.map(() => 'final')} />
    <p>Reset copies the saved row back, so the working copy becomes the original order again.</p>
  </>
}

// Shows one edge input and its result. The frames come from the authored input.
function EdgeExample({ text, note }) {
  const sample = buildTrace(parseInput(text))
  return <section aria-label="Edge example">
    <ValueRow label="Edge input" values={sample.input} captions={sample.input.map(() => 'in')} />
    <ValueRow label="Edge result" values={sample.result} captions={sample.result.map(() => 'out')} states={sample.result.map(() => 'final')} />
    <p>{note}</p>
  </section>
}

// A self-swap draw: j equals i. Uses the run if it has one, otherwise an authored input.
function SelfSwap({ run }) {
  const { frame, values } = pickFrame(run, f => f.phase === 'select' && f.i === f.j, SELF_SWAP_CANDIDATES)
  if (!frame) return <p>No self-swap draw is shown here.</p>
  return <>
    <ValueRow label="Array at the draw" values={frame.array} states={frameStates(frame)} captions={frame.array.map((_, k) => k)} />
    <p>{frame.message} The draw is {frame.j}, so position {frame.i} stays as it is and becomes final.</p>
  </>
}

// Each loop step has one fewer candidate. The pool row marks the positions that can still move.
function Pool({ run }) {
  const steps = (run?.frames ?? []).filter(frame => frame.phase === 'loop')
  if (!steps.length) return <p>No loop step runs for this input.</p>
  return <ol>{steps.map((frame, k) => <li key={k}>
    <ValueRow label={`Pool for position ${frame.i}`} values={frame.array}
      states={frame.array.map((_, index) => (index <= frame.i ? 'pool' : 'final'))}
      captions={frame.array.map((_, index) => index)} />
    <small>Position {frame.i} can take one of {frame.i + 1} values.</small>
  </li>)}</ol>
}

// Implementation scenes show the trace frames that match one kind of step.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-loop': frame => frame.phase === 'loop',
  'impl-pick': frame => frame.phase === 'select',
  'impl-swap': frame => frame.phase === 'swap',
  'impl-done': frame => frame.phase === 'complete',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start by copying the input twice.',
  'impl-loop': 'Set i to the next position from the end.',
  'impl-pick': 'Draw j uniformly from 0 to i.',
  'impl-swap': 'Swap array[i] with array[j].',
  'impl-done': 'Return the shuffled working copy.',
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = (run?.frames ?? []).filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <ValueRow label="Working array" values={frame.array} states={frameStates(frame)} captions={frame.array.map((_, k) => k)} />
    </li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Result run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Result run={run} />
  </>

  if (id === 'req-permutation') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PermutationCheck run={run} />
  </>

  if (id === 'req-every-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <AllOrders />
  </>

  if (id === 'req-reset') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ResetDemo run={run} />
  </>

  if (id === 'intuition-fill-from-end') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Pool run={run} />
  </>

  if (id === 'edge-single-value') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample text={EDGE_INPUTS.single} note="The single value is returned unchanged." />
  </>

  if (id === 'edge-empty') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample text={EDGE_INPUTS.empty} note="The empty result is a valid output." />
  </>

  if (id === 'edge-two-values') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample text={EDGE_INPUTS.two} note="The result is either 5, 8 or 8, 5, depending on the one draw." />
  </>

  if (id === 'edge-self-swap') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SelfSwap run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Result run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Narration for each scene. Implementation scenes add the message of each matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
