// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

const CHIP_LIMIT = 24

// Scene ids in reading order. Implementation scenes map to one trace phase each.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'What counts as a zero' },
  { id: 'req-factor-pairs', title: 'Why only fives are counted' },
  { id: 'impl-start', title: 'Start the count' },
  { id: 'impl-check', title: 'Test the divisor' },
  { id: 'impl-add', title: 'Count the multiples' },
  { id: 'impl-grow', title: 'Move to the next power' },
  { id: 'impl-done', title: 'Read the result' },
  { id: 'edge-powers-of-five', title: 'A power of five counts twice' },
]

const IMPLEMENTATION_PHASE = {
  'impl-start': 'start',
  'impl-check': 'check',
  'impl-add': 'add',
  'impl-grow': 'grow',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Begin with zero zeros and the divisor 5.',
  'impl-check': 'The loop keeps going while the divisor is at most n. This comparison is the loop condition on the code line.',
  'impl-add': 'Add the number of multiples of the divisor up to n. The integer division n divided by the divisor gives that count.',
  'impl-grow': 'Multiply the divisor by 5 and test again. Each higher power of five adds its own multiples.',
  'impl-done': 'The loop has ended, so the running total is returned.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a whole number n from 0 to 10000. The output is how many zeros end the decimal form of n factorial. The answer is a count, not the factorial itself.',
  'expected-answer': 'A trailing zero comes from one factor of 10, which is one factor of 2 times one factor of 5. Factors of 2 always outnumber factors of 5 in n factorial, so counting factors of 5 gives the zero count.',
  'req-factor-pairs': 'Each multiple of 5 contributes one factor of 5. A multiple of 25 contributes a second one, and a multiple of 125 contributes a third. Counting only the multiples of 5 would miss those extra fives, so the loop visits every power of five.',
  'edge-powers-of-five': 'Take n equal to 25. The multiples of 5 are counted once at divisor 5, and 25 is counted again at divisor 25. That extra count is the second factor of 5 that 25 carries.',
}

// Chips for the numbers being counted: the multiples of the divisor, capped for large n.
function MultipleChips({ divisor, count }) {
  if (count <= 0) return <p><em>No multiple of {divisor} fits up to n.</em></p>
  const shown = Math.min(count, CHIP_LIMIT)
  return <div aria-label={`Multiples of ${divisor}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center', margin: '6px 0' }}>
    {Array.from({ length: shown }, (_, k) => <span key={k} style={{ fontFamily: 'monospace', padding: '2px 6px', borderRadius: 6, background: 'var(--primary)', color: 'var(--on-primary, #fff)' }}>{(k + 1) * divisor}</span>)}
    {count > shown && <small>and {count - shown} more multiples of {divisor}</small>}
  </div>
}

// The zero count as a sum of the per-divisor counts added so far.
function Breakdown({ run, frame }) {
  const index = run.frames.indexOf(frame)
  const adds = run.frames.slice(0, index + 1).filter(item => item.phase === 'add' && item.quotient != null)
  if (!adds.length) return <p>Zeros so far: <output>{frame.zeros}</output></p>
  return <p>
    Zeros so far: <output>{adds.map(item => item.quotient).join(' + ')} = {frame.zeros}</output>
  </p>
}

function FrameVisual({ run, frame }) {
  if (frame.phase === 'start') return <>
    <p>n is <output>{frame.n}</output>, the divisor is <output>{frame.divisor}</output>, and zeros is <output>{frame.zeros}</output>.</p>
  </>

  if (frame.phase === 'check' && frame.compare) {
    const { left, right, op, verdict } = frame.compare
    return <>
      <p><output>{left.label} {left.value}</output> {op} <output>{right.label} {right.value}</output>. {verdict}</p>
    </>
  }

  if (frame.phase === 'add') return <>
    <p>Multiples of <output>{frame.divisor}</output> up to <output>{frame.n}</output>: <output>{frame.quotient}</output>.</p>
    <MultipleChips divisor={frame.divisor} count={frame.quotient} />
    <Breakdown run={run} frame={frame} />
  </>

  if (frame.phase === 'grow') return <>
    <p>Divisor is now <output>{frame.divisor}</output>.</p>
    <Breakdown run={run} frame={frame} />
  </>

  if (frame.phase === 'done') return <>
    <p>Final count: <output>{run.result}</output> zeros.</p>
  </>

  return null
}

function EdgePowersOfFive() {
  const sample = buildTrace(25)
  const adds = sample.frames.filter(frame => frame.phase === 'add')
  return <section aria-label="Edge example">
    {adds.map((frame, index) => <div key={index}>
      <p>Divisor <output>{frame.divisor}</output> adds <output>{frame.quotient}</output>.</p>
      <MultipleChips divisor={frame.divisor} count={frame.quotient} />
    </div>)}
    <p>Total for 25: <output>{sample.result}</output>.</p>
  </section>
}

// One step per trace frame for implementation scenes, or one narration step for the others.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASE[id]) {
    const frames = run.frames.filter(frame => frame.phase === IMPLEMENTATION_PHASE[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <FrameVisual run={run} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'edge-powers-of-five') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgePowersOfFive />
  </>

  if (SCENE_TEXT[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Current input: <output>{run.input}</output>, zeros: <output>{run.result}</output>.</p>
  </>

  return null
}
