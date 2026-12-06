// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The input is one whole number n from 1 to 10000. The output is a list of n strings, one for each number from 1 to n, where a multiple of 3 becomes "Fizz", a multiple of 5 becomes "Buzz", and a multiple of both becomes "FizzBuzz".',
  'expected-answer': 'Each entry depends only on its own number. Divisibility by 3 and by 5 decides the label, and when neither applies the entry is the number written as text.',
  'rule-divisors': 'A number is a multiple of 3 when its remainder after division by 3 is zero, and similarly for 5. The two tests are independent, so a number can pass both, one, or neither. The combined case must be checked first.',
  'impl-start': 'Start with an empty answer list and i = 1. Nothing has been labelled yet.',
  'impl-check': 'For the current i, compute i mod 3 and i mod 5. These two remainders decide which label applies.',
  'impl-fizzbuzz': 'Both remainders are zero, so i is a multiple of 15. The combined label is added, and the other branches are skipped.',
  'impl-fizz': 'Only the mod 3 remainder is zero, so the label is "Fizz". The number is not also a multiple of 5 in this branch.',
  'impl-buzz': 'Only the mod 5 remainder is zero, so the label is "Buzz". The number is not also a multiple of 3 in this branch.',
  'impl-number': 'Neither remainder is zero, so the number itself, written as text, is the label.',
  'impl-done': 'The loop has reached n, so the answer holds exactly one entry for each number from 1 to n.',
  'edge-one': 'With n = 1, the loop runs once and the only entry is "1". This checks that the loop starts at 1 and not at 0.',
  'edge-combined': 'With n = 15, the number 15 is the first multiple of both 3 and 5. It must become "FizzBuzz" and not "Fizz" or "Buzz", which is why the combined test comes first.',
  'edge-no-multiples': 'With n = 2, no number is divisible by 3 or 5, so every entry is the number as text. The answer contains no label words at all.',
  'chosen-strategy': 'The loop tests each number once and adds one entry, so the time is O(n) and the space for the answer is O(n). No other work is needed.',
}

// Authored edge inputs, kept small and independent of any statement example.
const EDGE_INPUTS = {
  'edge-one': 1,
  'edge-combined': 15,
  'edge-no-multiples': 2,
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'check',
  'impl-fizzbuzz': frame => frame.phase === 'fizzbuzz',
  'impl-fizz': frame => frame.phase === 'fizz',
  'impl-buzz': frame => frame.phase === 'buzz',
  'impl-number': frame => frame.phase === 'number',
  'impl-done': frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  three: { background: '#dbeafe', color: '#1e40af', fontWeight: 700 },
  five: { background: '#fce7f3', color: '#9d174d', fontWeight: 700 },
  both: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  current: { outline: '2px solid #f59e0b' },
}

// The numbers 1 to n, with the multiples of 3 and 5 marked, and the current number outlined.
function DivisorStrip({ n, current }) {
  const count = Math.min(n, 30)
  const numbers = Array.from({ length: count }, (_, k) => k + 1)
  return <div aria-label="Numbers with divisor marks" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {numbers.map(value => {
      const three = value % 3 === 0
      const five = value % 5 === 0
      const style = three && five ? CELL.both : three ? CELL.three : five ? CELL.five : CELL.plain
      return <span key={value} style={{ ...CELL.base, ...style, ...(value === current ? CELL.current : null), display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{three ? '3' : ''}{five ? '5' : ''}</small>
      </span>
    })}
  </div>
}

// The answer so far as chips, in order. The newest entry is outlined.
function AnswerChips({ results }) {
  if (!results?.length) return <small>the answer is empty</small>
  return <div aria-label="Answer so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {results.map((text, index) => <span key={index} style={{
      padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12,
      outline: index === results.length - 1 ? '2px solid #f59e0b' : 'none',
    }}>{text}</span>)}
  </div>
}

// Shows the two remainders for the current frame and the decision they lead to.
function RemainderCheck({ frame }) {
  if (!frame || frame.i === undefined || frame.rem3 === null) return null
  return <div aria-label="Remainder check" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 13, margin: '8px 0' }}>
    <span>i = <code>{frame.i}</code></span>
    <span>i mod 3 = <code>{frame.rem3}</code></span>
    <span>i mod 5 = <code>{frame.rem5}</code></span>
    {frame.compare && <span>{frame.compare.verdict}</span>}
  </div>
}

function Outcome({ run }) {
  return <>
    <p>Result for the current input: <output>{run.result.length ? `${run.result.length} entries, ending with "${run.result[run.result.length - 1]}"` : 'empty list'}</output></p>
    <AnswerChips results={run.result} />
  </>
}

// Draws a single frame: the number strip, the remainder check and the answer built so far.
function FrameView({ run, frame }) {
  return <>
    <DivisorStrip n={run.input} current={frame?.i ?? 0} />
    <RemainderCheck frame={frame} />
    <AnswerChips results={frame?.results ?? []} />
  </>
}

function EdgeExample({ scene }) {
  const n = EDGE_INPUTS[scene.id]
  if (!n) return null
  const sample = buildTrace(n)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>n = {n}</strong></p>
    <DivisorStrip n={n} current={0} />
    <AnswerChips results={sample.result} />
    <p><small>Frames: {sample.frames.length}. Final state: {last.message ?? 'done'}</small></p>
  </section>
}

// Builds the steps for one implementation scene. Each step shows one frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: frame.why,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run ? run.frames.filter(IMPLEMENTATION_FILTERS[id]) : []
    const frame = frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frame ? <FrameView run={run} frame={frame} /> : <p><em>No matching step in this run.</em></p>}
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run ? <Outcome run={run} /> : null}
  </>

  if (id === 'rule-divisors') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DivisorStrip n={15} current={0} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run ? <Outcome run={run} /> : null}
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
