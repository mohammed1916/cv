// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes. Sample inputs are original, not from a problem statement.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-sign', 'req-repeat-marks', 'edge-zero', 'edge-exact', 'edge-negative'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-long-division', 'intuition-remainder-repeats'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-remainder-bound'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-sign', 'impl-digit', 'impl-cycle', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes.
export const EDGE_EXAMPLES = {
  'edge-zero': { label: 'Zero numerator', numerator: 0, denominator: 5 },
  'edge-exact': { label: 'Exact quotient', numerator: -50, denominator: 8 },
  'edge-negative': { label: 'Negative denominator', numerator: 7, denominator: -12 },
}

// Sample run used when the current input never reaches a frame that a scene needs.
const SAMPLE_INPUT = { numerator: 5, denominator: 6 }

export const SCENE_TEXT = {
  'input-output': 'The input is a numerator and a non-zero denominator. The output is the fraction written as a decimal string.',
  'expected-answer': 'When the decimal part repeats, the repeating digits are wrapped in parentheses. Otherwise the string simply ends.',
  'req-sign': 'The sign of the answer depends only on the two signs: a negative result when exactly one input is negative.',
  'req-repeat-marks': 'The parentheses start at the first digit of the cycle. A digit that repeats right away is still wrapped, for example 0.(3).',
  'edge-zero': 'A zero numerator gives "0" at once, with no dot and no digits.',
  'edge-exact': 'If the remainder is 0 at the start of the fraction, the division is exact and no digits follow the dot.',
  'edge-negative': 'A negative denominator is handled like a negative numerator: the sign is taken once and the magnitudes are divided.',
  'intuition-long-division': 'Schoolbook long division produces one digit at a time. Each digit comes from the current remainder multiplied by 10.',
  'intuition-remainder-repeats': 'The remainder is always smaller than the denominator, so there are only that many possible states. The same remainder means the same future digits.',
  'alt-remainder-bound': 'Another idea is to search for repeated digit strings. The remainder table is simpler, because a repeated remainder proves the cycle exactly.',
  'chosen-strategy': 'Use long division with a table from remainder to the position of its next digit. Stop at remainder 0, or at the first remainder seen before.',
  'impl-start': 'Start with the numerator and denominator, and check for a zero numerator.',
  'impl-sign': 'Decide the sign, take the absolute values, and write the integer part.',
  'impl-digit': 'Each step multiplies the remainder by 10, appends the next digit, and keeps the new remainder below the denominator.',
  'impl-cycle': 'Before a digit is produced, check the table. A remainder already in the table closes the cycle, so wrap from its saved position.',
  'impl-finish': 'Return the string once the remainder reaches 0, or once a cycle has been wrapped.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-sign': frame => frame.phase === 'sign' || frame.phase === 'integer',
  'impl-digit': frame => frame.phase === 'record' || frame.phase === 'digit',
  'impl-cycle': frame => frame.phase === 'cycle',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start by reading the input.',
  'impl-sign': 'Decide the sign, then write the integer part.',
  'impl-digit': 'Record the remainder, then produce its next digit.',
  'impl-cycle': 'A remainder is repeated, so the digits from its first position are wrapped.',
  'impl-finish': 'Return the decimal string.',
}

export function traceFor(input) {
  return buildTrace(parseInput(JSON.stringify(input)))
}

// Scene beats for the guided story. Implementation scenes list the matching trace frames.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Frames of the run that a scene needs. Falls back to the sample run when the current input never reaches one.
function framesWith(run, test) {
  const own = run.frames.find(test)
  if (own) return { frames: run.frames, frame: own, input: run.input }
  const sample = traceFor(SAMPLE_INPUT)
  return { frames: sample.frames, frame: sample.frames.find(test), input: sample.input }
}

// Pairs each "record" frame (remainder r) with the "digit" frame after it: r times 10 gives digit and new remainder.
function digitSteps(frames) {
  const steps = []
  let before = null
  for (const frame of frames) {
    if (frame.phase === 'record') before = frame.remainder
    if (frame.phase === 'digit' && before !== null) {
      steps.push({ before, times: before * 10, digit: frame.digit, after: frame.remainder, den: frame.denominator })
      before = null
    }
  }
  return steps
}

function Equation({ numerator, denominator }) {
  return <p aria-label="Division"><strong>{numerator} ÷ {denominator}</strong></p>
}

// The decimal string so far. Parentheses are highlighted, and the newest digit is marked when given.
function DecimalText({ text, newest = false }) {
  return <div aria-label="Decimal so far" style={{ fontFamily: 'monospace', fontSize: 18, padding: 8, border: '1px solid var(--border)', borderRadius: 6, margin: '8px 0' }}>
    {[...text].map((char, index) => {
      const paren = char === '(' || char === ')'
      const fresh = newest && index === text.length - 1
      return <span key={index} style={{ color: paren ? 'var(--primary)' : 'var(--text)', fontWeight: paren || fresh ? 700 : 400, background: fresh ? 'var(--surface-2, #fde68a)' : 'transparent' }}>{char}</span>
    })}
  </div>
}

// One row per digit: remainder r, times 10, digit, new remainder.
function DigitTable({ steps }) {
  if (!steps.length) return <p><em>No digits are produced for this input.</em></p>
  return <table aria-label="Digit steps" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
    <thead><tr><th>Remainder</th><th>× 10</th><th>Digit</th><th>New remainder</th></tr></thead>
    <tbody>{steps.map((step, index) => <tr key={index}>
      <td>{step.before}</td><td>{step.times}</td><td>{step.digit}</td><td>{step.after}</td>
    </tr>)}</tbody>
  </table>
}

// The remainder table: every remainder seen so far with the digit position it was saved for.
// In a cycle frame, the repeated remainder is highlighted.
function RemainderTable({ frame, text }) {
  const dotAt = text.indexOf('.')
  const digits = dotAt === -1 ? '' : text.slice(dotAt + 1).replace(/[()]/g, '')
  if (!frame.seen.length) return <p><em>No remainders saved yet.</em></p>
  return <ul aria-label="Remainders seen" style={{ fontFamily: 'monospace' }}>
    {frame.seen.map((entry, index) => {
      const repeated = frame.phase === 'cycle' && entry.remainder === frame.remainder
      const digitIndex = entry.position - dotAt - 1
      return <li key={index} style={{ fontWeight: repeated ? 700 : 400, color: repeated ? 'var(--primary)' : 'var(--text)' }}>
        remainder {entry.remainder} saved for digit {digitIndex} ({digits[digitIndex] ?? '?'}){repeated ? ', seen again' : ''}
      </li>
    })}
  </ul>
}

function Outcome({ run }) {
  return <>
    <Equation numerator={run.input.numerator} denominator={run.input.denominator} />
    <DecimalText text={run.result} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function SignScene({ run }) {
  const { frame } = framesWith(run, f => f.phase === 'sign')
  return <>
    <Equation numerator={run.input.numerator} denominator={run.input.denominator} />
    <p>{frame.compare?.verdict ?? frame.message}</p>
    <p>{frame.why}</p>
  </>
}

// Digit by digit: the remainder times 10, the digit it gives, and the new remainder.
function LongDivision({ run }) {
  const { frames, input } = framesWith(run, f => f.phase === 'digit')
  const steps = digitSteps(frames)
  return <>
    <Equation numerator={input.numerator} denominator={input.denominator} />
    <DigitTable steps={steps} />
    <p>Each row is one digit. The remainder is below the denominator, so the rows can only take that many values.</p>
  </>
}

// The cycle: the table, then the wrapped string once the repeat is found.
function CycleScene({ run }) {
  const { frame, input } = framesWith(run, f => f.phase === 'cycle')
  if (!frame) return <p>This input ends without a cycle.</p>
  const wrapped = frame.text
  return <>
    <Equation numerator={input.numerator} denominator={input.denominator} />
    <RemainderTable frame={frame} text={frame.text} />
    <DecimalText text={frame.text} newest />
    <p>{frame.message}</p>
    <p>{frame.why}</p>
    <p>Wrapped: <output>{wrapped}</output></p>
  </>
}

// Each remainder a digit can follow is below the denominator, so the table is bounded by that size.
function RemainderBound({ run }) {
  const denominator = Math.abs(run.input.denominator)
  const used = run.frames.filter(f => f.phase === 'record').length
  return <>
    <p>The table can hold at most {denominator - 1} nonzero remainders for denominator {run.input.denominator}, so the loop is bounded by that size.</p>
    <p>This run saved {used} remainder{used === 1 ? '' : 's'} before it stopped.</p>
  </>
}

function EdgeScene({ id }) {
  const example = EDGE_EXAMPLES[id]
  if (!example) return null
  const { label, ...input } = example
  const sample = traceFor(input)
  return <section aria-label="Edge example">
    <p><strong>{label}</strong></p>
    <Equation numerator={input.numerator} denominator={input.denominator} />
    <DecimalText text={sample.result} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.text && <DecimalText text={frame.text} newest={frame.phase === 'digit'} />}
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeScene id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-sign') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SignScene run={run} />
  </>

  if (id === 'req-repeat-marks' || id === 'intuition-remainder-repeats') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CycleScene run={run} />
  </>

  if (id === 'intuition-long-division') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LongDivision run={run} />
  </>

  if (id === 'alt-remainder-bound' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RemainderBound run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
