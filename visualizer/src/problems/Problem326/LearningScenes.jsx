// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is an object with one integer field n, which may be negative. The output is true when some whole number k makes n equal to 3 to the power k, and false otherwise. Zero and negative numbers always return false.',
  'expected-answer': 'The answer is true only when the value left at the end of the loop is exactly 1. Each division by 3 that succeeds removes one factor of 3 from n. If the value that remains is anything else, a factor other than 3 is still present, so the answer is false.',
  'req-base3-shape': 'Written in base 3, a power of three is a single 1 followed only by zeros. Dividing by 3 removes the last base-3 digit, so repeated division strips the zeros one at a time. A number that ends with a non-zero digit can never be divided evenly and must stop early.',
  'req-nonpositive': 'A power of three is always positive, because 3 to any whole power is positive. Zero and negative inputs are therefore rejected before any division happens. The guard is the first line of the code for this reason.',
  'edge-negative': 'With a negative input the guard fires immediately. No division runs, and the function returns false. This case checks that the sign is tested before the remainder.',
  'edge-one': 'The value 1 is 3 to the power 0, so it is a power of three. The loop never divides because 1 leaves remainder 1, and the final check finds exactly 1. This is the boundary between a power and a non-power.',
  'edge-not-power': 'Here 12 is divisible by 3 once, which leaves 4. The value 4 has remainder 1, so the loop stops at 4. Because 4 is not 1, the answer is false even though the first division worked.',
  'edge-large-power': 'The value 243 is 3 to the power 5. It divides by 3 five times, one time per base-3 zero, and every division succeeds. The loop stops at exactly 1, so the answer is true.',
  'impl-start': 'The guard runs first. A non-positive value returns false at once, and a positive value continues to the divide loop.',
  'impl-check': 'Each pass of the loop tests the remainder of the current value after division by 3. A remainder of 0 means another factor of 3 can be removed, and a non-zero remainder ends the loop.',
  'impl-divide': 'When the remainder is 0, the value is divided by 3. In base 3 this drops the last digit, and the new value is checked again on the next pass.',
  'impl-done': 'The loop has stopped, so the final value decides the answer. It is returned as true only when that value is exactly 1.',
  'intuition-drop-digit': 'Dividing by 3 is the same as deleting the last base-3 digit. A power of three loses its zeros one by one and ends at the single leading 1. Any other digit blocks the process before it reaches 1.',
  'alt-power-table': 'Another method lists every power of three that fits in a 32-bit signed integer and checks membership. It is correct, but it depends on the range being fixed. The division loop needs no table and works for any size of input.',
  'chosen-strategy': 'The division loop checks the remainder once per factor, so it takes O(log3 n) steps and O(1) space. Each step either removes a factor of 3 or stops the process. This is the method the code uses.',
}

// Implementation scenes show the trace frames that match one phase of the code.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'guard',
  'impl-check': frame => frame.phase === 'test',
  'impl-divide': frame => frame.phase === 'divide',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Check the sign before any division.',
  'impl-check': 'Test whether the current value is divisible by 3.',
  'impl-divide': 'Divide the current value by 3.',
  'impl-done': 'Compare the value that remains with 1.',
}

// Authored inputs for the edge scenes. Each one is run through the same solver.
const EDGE_EXAMPLES = {
  'edge-negative': { input: '{"n": -9}', label: 'A negative number' },
  'edge-one': { input: '{"n": 1}', label: 'The value 1' },
  'edge-not-power': { input: '{"n": 12}', label: 'Divisible once, then stuck at 4' },
  'edge-large-power': { input: '{"n": 243}', label: 'Five divisions down to 1' },
}

const sampleRun = text => buildTrace(parseInput(text))

const CELL = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, padding: '4px 6px',
  textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)',
  background: 'var(--surface)', color: 'var(--text)',
}
const CELL_REMOVED = { opacity: 0.4, textDecoration: 'line-through' }
const CELL_HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// Draws n in base 3. Digits removed by the divisions are struck through, and the digit under test is highlighted.
function BaseThreeDigits({ n, divisions, testing = false }) {
  if (!(n > 0)) return <p><em>No base-3 digits: the guard rejects {n}.</em></p>
  const digits = n.toString(3).split('')
  const kept = digits.length - divisions
  return <div role="img" aria-label={`${n} written in base 3`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {digits.map((digit, index) => {
      const removed = index >= kept
      const hot = testing && index === kept - 1
      return <span key={index} style={{ ...CELL, ...(removed ? CELL_REMOVED : {}), ...(hot ? CELL_HOT : {}) }}>{digit}</span>
    })}
  </div>
}

// The values after each division, left to right. The current value is highlighted.
function ValueChain({ history }) {
  return <ol aria-label="Values after each division" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {history.map((value, index) => <li key={index} style={{ ...CELL, ...(index === history.length - 1 ? CELL_HOT : {}) }}>{value}</li>)}
  </ol>
}

// One implementation frame: the message, the base-3 digits at that moment, the value chain and the comparison.
function FrameStep({ frame }) {
  return <>
    <p>{frame.message}</p>
    <BaseThreeDigits n={frame.n} divisions={frame.divisions} testing={frame.phase === 'test'} />
    <ValueChain history={frame.history} />
    {frame.compare && <p>{frame.compare.left.label}: <output>{frame.compare.left.value}</output> compared with {frame.compare.right.label.toLowerCase()} <output>{frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
  </>
}

// Final state of a run: the digits that remain and the answer.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <BaseThreeDigits n={run.input} divisions={last.divisions} />
    <ValueChain history={last.history} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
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
      <FrameStep frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-base3-shape') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={{ id: 'edge-large-power' }} />
  </>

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
