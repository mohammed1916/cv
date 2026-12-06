// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const sampleRun = text => buildTrace(parseInput(text))

// Authored sample inputs, used only when the current input never runs the step being shown.
const FALLBACK = { check_zero: '0', start: '-2358', extract: '2358', divide: '2358', negate: '-2358', done: '2358' }

// Returns a run that contains the given phase: the current run when it has one, otherwise an authored sample.
function runWithPhase(run, phase) {
  if (run?.frames?.some(frame => frame.phase === phase)) return run
  return sampleRun(FALLBACK[phase])
}

const TEXT = {
  'input-output': 'The input is one integer num, between -10^7 and 10^7. The output is a string holding the base-7 digits of num, with a minus sign in front when num is negative.',
  'expected-answer': 'The answer is made only of the digits 0 to 6. Its value, read in base 7, equals the input. Zero has the single digit "0".',
  'req-divide-by-seven': 'Base 7 is counted in groups of seven. Dividing by 7 splits off the lowest digit as the remainder, and the quotient carries the higher groups. Repeating this on the quotient gives every digit.',
  'req-sign': 'A negative input has the same digits as its absolute value, with a minus sign placed in front. So the work is done on |num| and the sign is added last.',
  'edge-zero': 'Zero is written "0" in every base. The loop would never run for zero, so it is answered directly.',
  'edge-negative': 'Here the magnitude is converted first and the minus sign is attached at the end. The digit steps are the same as for the positive number.',
  'edge-boundary': 'The largest allowed magnitude, 10^7, needs nine base-7 digits, so the loop divides nine times. The number of divisions grows only logarithmically with the input.',
  'intuition-remainder-is-digit': 'The remainder of a division by 7 is always from 0 to 6, which is exactly one base-7 digit. The lowest digit is found first, so each new digit is placed in front of the ones already found.',
  'intuition-stop-at-zero': 'Each division shrinks the value. When the quotient reaches 0 there are no higher groups left, so every digit has been produced and the loop stops.',
  'impl-check-zero': 'Check for zero first and return "0" straight away.',
  'impl-start': 'Record the sign and switch to the absolute value. The digit collection starts from an empty string.',
  'impl-extract': 'Take value mod 7 as the next digit and put it in front of the digits found so far.',
  'impl-divide': 'Replace value with value div 7. The loop continues while this value is still positive.',
  'impl-negate': 'When the input was negative, put a minus sign in front of the digits.',
  'impl-done': 'Return the collected digits as the base-7 representation.',
  'chosen-strategy': 'The chosen method divides by 7 repeatedly, so it takes O(log7 |num|) time and space, about nine divisions for the largest input. It needs no conversion helper from the standard library.',
}

const IMPLEMENTATION_PHASES = {
  'impl-check-zero': 'check_zero',
  'impl-start': 'start',
  'impl-extract': 'extract',
  'impl-divide': 'divide',
  'impl-negate': 'negate',
  'impl-done': 'done',
}

// One cell per digit. The newest digit (the first one, prepended) is highlighted.
function DigitRow({ digits, label = 'Digits so far' }) {
  const cells = [...String(digits ?? '')]
  return <div aria-label={label} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>{label}:</span>
    {cells.length === 0 && <em>none yet</em>}
    {cells.map((digit, index) => <span key={index} style={{
      minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6,
      border: '1px solid var(--border)', fontWeight: index === 0 ? 700 : 400,
      background: index === 0 ? 'var(--primary)' : 'var(--surface)',
      color: index === 0 ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{digit}</span>)}
  </div>
}

// One row per division: the value, its remainder (the digit) and its quotient (the next value).
function Divisions({ run }) {
  const source = runWithPhase(run, 'extract')
  const rows = source.frames.filter(frame => frame.phase === 'extract')
  return <>
    {source !== run && <p><small>The current input does not divide, so a sample input is shown.</small></p>}
    <table aria-label="Divisions by 7">
      <thead><tr><th>value</th><th>value mod 7 (digit)</th><th>value div 7 (next value)</th></tr></thead>
      <tbody>{rows.map((frame, index) => <tr key={index}>
        <td>{frame.value}</td><td>{frame.remainder}</td><td>{Math.floor(frame.value / 7)}</td>
      </tr>)}</tbody>
    </table>
    <DigitRow digits={rows.at(-1)?.digits} />
  </>
}

// Compares a negative input with its positive magnitude: same digits, sign added at the end.
function SignComparison() {
  const negative = sampleRun('-2358')
  const positive = sampleRun('2358')
  return <>
    <p>Input 2358 gives <output>{positive.result}</output>. Input -2358 gives <output>{negative.result}</output>.</p>
    <DigitRow digits={positive.result} label="Magnitude digits" />
    <DigitRow digits={negative.result} label="With the sign" />
  </>
}

function Outcome({ run }) {
  return <>
    <p>Input: <output>{String(run.input)}</output></p>
    <p>Result for the current input: <output>{run.result}</output></p>
    <DigitRow digits={run.result} label="Result digits" />
  </>
}

function EdgeResult({ text }) {
  const sample = sampleRun(text)
  return <>
    <p>Input <output>{text}</output> gives <output>{sample.result}</output>.</p>
    <DigitRow digits={sample.result} label="Result digits" />
  </>
}

// Lists the frames of one phase, each with its own explanation and digits so far.
function ImplementationFrames({ phase, run }) {
  const source = runWithPhase(run, phase)
  const frames = source.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    {source !== run && <p><small>The current input skips this step, so a sample input is shown.</small></p>}
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <p>{frame.why}</p>
      <DigitRow digits={frame.digits} />
    </li>)}</ol>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const phase = IMPLEMENTATION_PHASES[id]
  if (phase) return <>
    <p>{TEXT[id]}</p>
    <ImplementationFrames phase={phase} run={run} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-divide-by-seven' || id === 'intuition-remainder-is-digit' || id === 'intuition-stop-at-zero') return <>
    <p>{TEXT[id]}</p>
    <Divisions run={run} />
  </>

  if (id === 'req-sign') return <>
    <p>{TEXT[id]}</p>
    <SignComparison />
  </>

  if (id === 'edge-zero') return <>
    <p>{TEXT[id]}</p>
    <EdgeResult text="0" />
  </>

  if (id === 'edge-negative') return <>
    <p>{TEXT[id]}</p>
    <EdgeResult text="-2358" />
  </>

  if (id === 'edge-boundary') return <>
    <p>{TEXT[id]}</p>
    <EdgeResult text="10000000" />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return null
}

// One guided step per scene. Implementation scenes get one step per matching trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const source = runWithPhase(run, phase)
    return source.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
