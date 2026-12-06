// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const MOD = 1337

const SCENE_TEXT = {
  'input-output': 'The input is a base a and an exponent b written as a list of decimal digits, for example 47 with digits 1, 2, 3, 4. The output is a raised to b, reported modulo 1337. The exponent can have up to 2000 digits, so it is far too large to build as a number.',
  'expected-answer': 'The answer is the remainder of a^b after division by 1337. Only the remainder matters, so every intermediate product can be reduced modulo 1337 as soon as it is formed.',
  'req-digit-place': 'Each digit of b stands for a decimal place. Writing b as a sum of digit times power of ten lets the power a^b be split into one factor per digit: a^b is the product over each digit d at place i of (a^(10^i))^d.',
  'req-reduce-early': 'Reducing modulo 1337 at every multiplication keeps each number below 1337 times 1337. Since reduction commutes with multiplication, the final remainder is the same as if the full power had been computed.',
  'edge-single-digit': 'With a single exponent digit there is only one place, so the result is just the base raised to that digit, reduced modulo 1337. The loop runs once and never shifts the base.',
  'edge-zero-digit': 'A zero digit contributes a factor of one, but the base still shifts to the next place. The exponent 10 is written as digits 1 and 0, so the zero must still move the base up one place before the 1 is used.',
  'edge-base-multiple': 'When the base is a multiple of 1337, its remainder is zero, so every nonzero digit power is zero and the answer is zero. The reduction step at the start handles this without a special case.',
  'impl-start': 'Start by reducing the base modulo 1337 and setting result to 1. The empty product is 1, so multiplying by digit factors builds the answer from there.',
  'impl-digit': 'Take the rightmost digit that has not been used. Reading from the right pairs each digit with the power of ten that matches its place.',
  'impl-power': 'Raise the current base to the digit with a loop of multiplications, reducing modulo 1337 after each one. This gives the factor for this decimal place.',
  'impl-accumulate': 'Multiply that factor into result and reduce modulo 1337. Each digit contributes exactly one multiplication to the running product.',
  'impl-shift': 'Raise the base to the tenth power, reduced modulo 1337. Moving one decimal place left multiplies the exponent by ten, so this prepares the base for the next digit.',
  'impl-done': 'Every digit has been used, so result holds a raised to b modulo 1337.',
  'intuition-shift-tenth': 'Instead of tracking a^(10^i) separately for each place, the code keeps one base and replaces it with its tenth power after each digit. The base always matches the place being processed.',
  'alt-direct-exponent': 'Build the exponent as one big number and use fast exponentiation. That needs an integer with up to 2000 digits, which is much more work and memory than the problem needs. Digit-by-digit reduction avoids it entirely.',
  'chosen-strategy': 'The digit-by-digit method makes one pass over the digits. Each digit costs about ten multiplications for the digit power and the shift, so the time is linear in the number of digits. Only a few numbers are stored at any time.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init' && frame.activeLine === 4,
  'impl-digit': frame => frame.phase === 'digit',
  'impl-power': frame => frame.phase === 'power',
  'impl-accumulate': frame => frame.phase === 'multiply',
  'impl-shift': frame => frame.phase === 'shift',
  'impl-done': frame => frame.phase === 'done',
}

const edgeExamples = {
  'edge-single-digit': '9 ; 5',
  'edge-zero-digit': '2 ; 1,0',
  'edge-base-multiple': '2674 ; 3,1',
}

function sampleRun(input) {
  return buildTrace(parseInput(input))
}

const cellStyle = {
  digit: { minWidth: 34, padding: '6px 8px', textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, borderRadius: 4, border: '2px solid var(--border)', background: 'var(--surface2)' },
  current: { borderColor: '#0284c7', background: '#dbeafe' },
  done: { borderColor: '#10b981', background: '#d1fae5' },
  box: { padding: 10, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', fontFamily: 'monospace' },
}

// Digits drawn in their written order, with the processed ones coloured. Processing runs right to left.
function DigitStrip({ digits, processed = 0, current = -1 }) {
  const count = digits.length
  return <div aria-label="Exponent digits" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {digits.map((digit, index) => {
      const style = index === current ? cellStyle.current : index >= count - processed ? cellStyle.done : null
      return <div key={index} style={{ ...cellStyle.digit, ...style }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>b[{index}]</div>
        {digit}
      </div>
    })}
  </div>
}

function Readout({ frame }) {
  return <div style={{ ...cellStyle.box, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
    <span>base<br /><b>{frame.base}</b></span>
    <span>digit<br /><b>{frame.digit ?? '-'}</b></span>
    <span>digit power<br /><b>{frame.power ?? '-'}</b></span>
    <span>result<br /><b>{frame.result}</b></span>
  </div>
}

function Outcome({ run }) {
  return <>
    <DigitStrip digits={run.input.digits} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function ModularLoop({ run }) {
  const frame = run.frames.find(f => f.phase === 'power') ?? run.frames[run.frames.length - 1]
  return <>
    <Readout frame={frame} />
    <p>Every value shown is already reduced modulo {MOD}, so it stays below {MOD}.</p>
  </>
}

function PlaceShift({ run }) {
  const shifts = run.frames.filter(f => f.phase === 'shift')
  return <>
    <ol>{shifts.map((frame, k) => <li key={k}>
      <p>After digit b[{frame.index}] the base becomes <output>{frame.base}</output>, the factor for the next place to the left.</p>
    </li>)}</ol>
    <p>Each shift raises the base to the tenth power, so the base always matches the place being processed.</p>
  </>
}

function EdgeExample({ scene }) {
  const input = edgeExamples[scene.id]
  if (!input) return null
  const sample = sampleRun(input)
  return <section aria-label="Edge example">
    <p>Example input: <code>{input}</code></p>
    <DigitStrip digits={sample.input.digits} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

function DigitStepList({ run, frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <DigitStrip digits={run.input.digits} processed={frame.processed.length} current={frame.index ?? -1} />
    <Readout frame={frame} />
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    return <DigitStepList run={run} frames={run.frames.filter(IMPLEMENTATION_FILTERS[id])} />
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-digit-place') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DigitStrip digits={run.input.digits} />
  </>

  if (id === 'req-reduce-early' || id === 'intuition-shift-tenth') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ModularLoop run={run} />
    {id === 'intuition-shift-tenth' && <PlaceShift run={run} />}
  </>

  if (id === 'alt-direct-exponent' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
