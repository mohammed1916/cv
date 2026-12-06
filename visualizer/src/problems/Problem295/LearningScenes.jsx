// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample streams. Each one is chosen so a balancing phase that is missing from the run still appears.
const SAMPLE_FOR_PHASE = {
  balance_order: '[1, 2, 3]',
  balance_size_sl: '[1, 2]',
  balance_size_ls: '[1, 2, 3]',
}

const EDGE_EXAMPLES = {
  'edge-single': { label: 'One number', input: '[5]' },
  'edge-equal': { label: 'Repeated values', input: '[4, 4, 4]' },
  'edge-descending': { label: 'Descending stream', input: '[9, 8, 7, 6]' },
  'edge-negative': { label: 'Negative values', input: '[-3, -8, 0]' },
}

// Each frame-driven scene shows the frames of one heap phase.
const PHASE_SCENES = {
  'impl-start': 'init',
  'impl-push': 'push_small',
  'impl-fix-order': 'balance_order',
  'impl-shift-large': 'balance_size_sl',
  'impl-shift-small': 'balance_size_ls',
  'impl-median': 'median',
}

export const SCENE_IDS = [
  'input-output',
  'expected-answer',
  'req-two-halves',
  'req-median-from-tops',
  'impl-start',
  'impl-push',
  'impl-fix-order',
  'impl-shift-large',
  'impl-shift-small',
  'impl-median',
  'edge-single',
  'edge-equal',
  'edge-descending',
  'edge-negative',
  'alt-resort-prefix',
  'chosen-strategy',
]

// Narration for every non-frame scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The stream arrives one number at a time. After each number is added, the median of all numbers seen so far must be reported. The answers are collected in order.',
  'expected-answer': 'The answer for each step is the middle value of the sorted numbers seen so far. With an even count, it is the average of the two middle values.',
  'req-two-halves': 'Split the numbers into two halves. The lower half is a max-heap, so its top is the largest lower value. The upper half is a min-heap, so its top is the smallest upper value.',
  'req-median-from-tops': 'The median sits between the two tops. If the halves are the same size, the median is the average of the tops. If the lower half has one more value, its top is the median by itself.',
  'impl-start': 'Both heaps start empty, so no median exists yet. The first number will go into the lower half.',
  'impl-push': 'Each new number goes into the lower half first. The next steps repair the order and the sizes, so the two tops stay on the correct sides of the median.',
  'impl-fix-order': 'If the largest lower value is above the smallest upper value, the halves are out of order. The top of the lower half moves to the upper half to fix it.',
  'impl-shift-large': 'The lower half may hold at most one more value than the upper half. When it holds two more, its top moves across to the upper half.',
  'impl-shift-small': 'The upper half must not hold more values than the lower half. When it does, its smallest value moves back to the lower half.',
  'impl-median': 'After the balancing steps, the sizes differ by at most one. Equal sizes mean the median is the mean of the two tops. Otherwise the lower top is the median.',
  'edge-single': 'With one number, the lower half holds it and the upper half is empty. The median is that number, and the code must not look for a second value.',
  'edge-equal': 'Repeated values can sit in either half. The order check uses strict comparison, so equal values do not force a move.',
  'edge-descending': 'Each new number is smaller than the ones before it, so it keeps moving toward the lower side. The balancing steps keep the halves correct as the median shifts.',
  'edge-negative': 'Negative values are handled the same way. The lower heap stores negated values, so its top still gives the largest lower value.',
  'alt-resort-prefix': 'A simpler method sorts all numbers seen so far after each insert, then reads the middle. It is correct, but each step repeats the sorting work, so long streams are slow.',
  'chosen-strategy': 'Two heaps keep the halves ordered with O(log n) work per insert and O(1) work to read the median. The space used is O(n).',
}

const SCENE_TITLES = {
  'impl-start': 'Start with empty heaps',
  'impl-push': 'Push onto the lower half',
  'impl-fix-order': 'Fix the order',
  'impl-shift-large': 'Shift to the upper half',
  'impl-shift-small': 'Shift back to the lower half',
  'impl-median': 'Read the median',
}

const CHIP = {
  fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)',
  background: 'var(--surface)', color: 'var(--text)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
}
const CHIP_TOP = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const CHIP_HOT = { outline: '2px solid var(--primary)', fontWeight: 700 }

const traceFor = text => buildTrace(parseInput(text))

// Frames of one phase from the run. When the run never reaches the phase, the authored sample supplies them.
function framesFor(run, phase) {
  const own = run.frames.filter(frame => frame.phase === phase)
  if (own.length || !SAMPLE_FOR_PHASE[phase]) return { frames: own, sample: false, input: run.input }
  const sample = traceFor(SAMPLE_FOR_PHASE[phase])
  return { frames: sample.frames.filter(frame => frame.phase === phase), sample: true, input: sample.input }
}

// One heap as a row of values. The top is the value next to the median; the value being moved or added is outlined.
function Heap({ label, values, hot }) {
  return <section aria-label={label} style={{ flex: '1 1 180px' }}>
    <strong style={{ fontSize: '0.9em' }}>{label}</strong>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', minHeight: 36, alignItems: 'center', margin: '6px 0' }}>
      {values.length === 0 ? <small>empty</small> : values.map((value, index) => <span key={index} className="guided-learning__piece"
        style={{ ...CHIP, ...(index === 0 ? CHIP_TOP : {}), ...(value === hot ? CHIP_HOT : {}) }}>
        <span>{value}</span>
        {index === 0 && <small style={{ fontSize: '0.7em' }}>top</small>}
      </span>)}
    </div>
  </section>
}

// Draws the two heaps for one frame, with its message, the comparison it made and the medians so far.
function HeapFrame({ frame }) {
  const hot = frame.moved ?? frame.num
  return <>
    <p>{frame.message}</p>
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Heap label="Lower half (max-heap)" values={frame.small} hot={hot} />
      <Heap label="Upper half (min-heap)" values={frame.large} hot={hot} />
    </div>
    {frame.compare && <p>
      {frame.compare.left.label} <output>{frame.compare.left.value}</output> {frame.compare.op} {frame.compare.right.label} <output>{frame.compare.right.value}</output>. {frame.compare.verdict}
    </p>}
    <p>Medians so far: {frame.medians.length ? frame.medians.join(', ') : 'none yet'}</p>
  </>
}

function Outcome({ run }) {
  return <>
    <p>Stream: <output>{run.input.join(', ')}</output></p>
    <p>Reported median after each number: <output>{run.result.join(', ')}</output></p>
  </>
}

function Sorted({ run }) {
  return <ol>{run.input.map((_, k) => {
    const prefix = [...run.input.slice(0, k + 1)].sort((a, b) => a - b)
    const mid = Math.floor(prefix.length / 2)
    const median = prefix.length % 2 ? prefix[mid] : (prefix[mid - 1] + prefix[mid]) / 2
    return <li key={k}>
      <span>sorted: {prefix.join(', ')}</span> → median <output>{median}</output>
    </li>
  })}</ol>
}

function EdgeScene({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = traceFor(example.input)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: stream <output>{sample.input.join(', ')}</output></p>
    <p>Reported medians: <output>{sample.result.join(', ')}</output></p>
    <HeapFrame frame={last} />
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const title = scene.title ?? SCENE_TITLES[id] ?? id

  if (PHASE_SCENES[id]) {
    const { frames, sample } = framesFor(run, PHASE_SCENES[id])
    if (!frames.length) return [{ title, narration: 'This step does not run for the current input.' }]
    return frames.map(frame => ({
      title,
      narration: `${sample ? 'Sample stream. ' : ''}${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (PHASE_SCENES[id]) {
    const { frames, sample, input } = framesFor(run, PHASE_SCENES[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      {sample && <p><small>Sample stream {input.join(', ')}: this balancing step does not run for the current input.</small></p>}
      <ol>{frames.map((frame, index) => <li key={index}>
        <HeapFrame frame={frame} />
      </li>)}</ol>
    </>
  }

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeScene id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-two-halves') return <>
    <p>{SCENE_TEXT[id]}</p>
    <HeapFrame frame={run.frames[0]} />
  </>

  if (id === 'req-median-from-tops' || id === 'chosen-strategy') {
    const last = run.frames[run.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <HeapFrame frame={last} />
    </>
  }

  if (id === 'alt-resort-prefix') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Sorted run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
