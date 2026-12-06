// Guided-story scenes for Problem 448. Each picture is drawn from the trace frames of the same run
// (or an authored sample when the run never reaches a frame), so it matches the line of code shown.
import { buildTrace, parseInput } from './algorithm.js'

const sample = json => buildTrace(parseInput(json))

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-mark': frame => frame.phase === 'mark',
  'impl-duplicate': frame => frame.phase === 'duplicate',
  'impl-collect': frame => frame.phase === 'collect',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the array as given. Nothing is marked yet.',
  'impl-scan': 'Read the next value v and compute its position v - 1.',
  'impl-mark': 'The position is positive, so this value is new. Negate that entry.',
  'impl-duplicate': 'The position is already negative, so this value is a repeat. Nothing changes.',
  'impl-collect': 'Check each position. A positive entry means its number i + 1 never appeared.',
  'impl-done': 'Every position has been checked, so the missing numbers are complete.',
}

const SCENE_TEXT = {
  'input-output': 'The input is an array of length n whose values are 1 to n. The output lists every value from 1 to n that does not appear in the array, in increasing order.',
  'expected-answer': 'The answer is the list of numbers that never appear. A value can appear more than once, so some numbers may be missing even though many entries are present.',
  'req-value-position': 'Each value v can point to one position in the array: index v - 1. Value 3 points to index 2, value 1 to index 0, and so on.',
  'req-negate-marks': 'To record that a value was seen, negate the entry at its position. A negative entry means "this position was named".',
  'req-repeat-no-change': 'If the entry at the target position is already negative, the value was seen before. The array is left as it is.',
  'req-missing-positive': 'After all values are read, a position that is still positive was never named. Its number i + 1 is missing.',
  'alt-membership': 'A set can also answer the question: store the values, then test each number from 1 to n. It is easy to read, but it uses O(n) extra space. The sign method uses the array itself.',
  'edge-single-cell': 'With one entry, the only possible value is 1. If it is present, nothing is missing.',
  'edge-all-same': 'Repeated values mark the same position again and again. Every other number stays missing.',
  'edge-all-present': 'When every value from 1 to n appears, every position is negative at the end, so the answer is empty.',
  'edge-all-missing': 'When most values are repeats, many positions stay positive. Each of them gives a missing number.',
  'edge-long-run': 'A longer mixed array shows that the marks are reused. Each value is read once, and the final scan reports the gaps.',
  'complexity': 'Each value is read once and each position is checked once, so the time is O(n). The marks live in the array, so the extra space is O(1) beyond the output.',
}

export const learningStages = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    { id: 'input-output', title: 'Input and output' },
    { id: 'expected-answer', title: 'Expected answer' },
  ] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: [
    { id: 'req-value-position', title: 'Value to position' },
    { id: 'req-negate-marks', title: 'Negative means seen' },
    { id: 'req-repeat-no-change', title: 'Repeats change nothing' },
    { id: 'req-missing-positive', title: 'Positive means missing' },
    { id: 'edge-single-cell', title: 'Edge: one cell' },
    { id: 'edge-all-same', title: 'Edge: repeated value' },
    { id: 'edge-all-present', title: 'Edge: all present' },
    { id: 'edge-all-missing', title: 'Edge: mostly repeats' },
    { id: 'edge-long-run', title: 'Edge: longer run' },
  ] },
  { id: 'implementation', label: 'Implementation', title: 'Follow the code', scenes: [
    { id: 'impl-start', title: 'Start' },
    { id: 'impl-scan', title: 'Read value' },
    { id: 'impl-mark', title: 'Mark' },
    { id: 'impl-duplicate', title: 'Already marked' },
    { id: 'impl-collect', title: 'Collect' },
    { id: 'impl-done', title: 'Complete' },
  ] },
  { id: 'alternatives', label: 'Alternatives', title: 'Compare approaches', scenes: [
    { id: 'alt-membership', title: 'Set membership' },
  ] },
  { id: 'complexity', label: 'Complexity', title: 'Check the cost', scenes: [
    { id: 'complexity', title: 'Time and space' },
  ] },
]

const EDGE_EXAMPLES = {
  'edge-single-cell': { label: 'One entry', input: '[1]' },
  'edge-all-same': { label: 'Repeated 2s', input: '[2,2]' },
  'edge-all-present': { label: 'Every value present', input: '[1,2,3,4,5]' },
  'edge-all-missing': { label: 'Mostly repeats', input: '[2,2,2,2]' },
  'edge-long-run': { label: 'Mixed longer array', input: '[2,2,4,4,5,7,7,1]' },
}

// Uses the run's own frames when they contain the wanted frame, otherwise an authored sample.
function pickFrame(run, test, fallbackJson) {
  const own = run.frames.find(test)
  if (own) return { frames: run.frames, input: run.input, frame: own }
  const alt = sample(fallbackJson)
  return { frames: alt.frames, input: alt.input, frame: alt.frames.find(test) }
}

const lastFrame = frames => frames[frames.length - 1]

// One row of array cells. Negative cells are marked; the source and target of the current read are outlined.
function Board({ cells, original, source = -1, target = -1, missing = -1 }) {
  return <div aria-label="Array marks" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map((cell, i) => {
      const marked = cell < 0
      const changed = original && original[i] !== cell
      const outline = i === target ? '2px solid var(--primary)' : i === source ? '2px dashed var(--primary)' : i === missing ? '2px solid #16a34a' : '1px solid var(--border)'
      return <span key={i} style={{
        minWidth: 48, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', outline,
        background: marked ? 'var(--surface-muted, #fee2e2)' : 'var(--surface)', color: 'var(--text)',
      }}>
        <small>pos {i}</small>
        <strong>{cell}</strong>
        <small>{changed ? `was ${original[i]}` : marked ? 'marked' : `needs ${i + 1}`}</small>
      </span>
    })}
  </div>
}

function Chips({ values, empty = 'nothing is missing' }) {
  if (!values.length) return <p><em>{empty}</em></p>
  return <p>Missing: {values.map(v => <output key={v} style={{ marginRight: 6, fontWeight: 700 }}>{v}</output>)}</p>
}

function Outcome({ run }) {
  return <>
    <Board cells={run.input} original={null} />
    <Chips values={run.result} />
  </>
}

function ValuePosition() {
  const nums = [3, 1, 3, 2]
  return <>
    <table aria-label="Value to position"><tbody>
      {nums.map((v, k) => <tr key={k}><td>read {k}</td><td>value {v}</td><td>→ position {v - 1}</td></tr>)}
    </tbody></table>
  </>
}

function NegateMark({ run }) {
  const { frames, frame } = pickFrame(run, f => f.phase === 'mark', '[3,1,3,2]')
  const before = frames.find(f => f.phase === 'scan' && f.k === frame.k)
  return <>
    <p>Before: value {frame.v} reads position {frame.t}.</p>
    <Board cells={before.cells} original={null} source={frame.k} target={frame.t} />
    <p>After negating position {frame.t}:</p>
    <Board cells={frame.cells} original={null} source={frame.k} target={frame.t} />
  </>
}

function RepeatNoChange({ run }) {
  const { frame } = pickFrame(run, f => f.phase === 'duplicate', '[3,1,3,2]')
  return <>
    <Board cells={frame.cells} original={null} source={frame.k} target={frame.t} />
    <p>Value {frame.v} points to position {frame.t}, which is already negative. The array does not change.</p>
  </>
}

function MissingPositive({ run }) {
  const { frame } = pickFrame(run, f => f.phase === 'collect' && f.result.length > 0, '[3,1,3,2]')
  return <>
    <Board cells={frame.cells} original={null} missing={frame.t} />
    <p>Position {frame.t} is still positive, so {frame.t + 1} never appeared.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  if (!example) return null
  const alt = sample(example.input)
  const end = lastFrame(alt.frames)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: {example.input}</p>
    <Board cells={end.cells} original={alt.input} />
    <Chips values={alt.result} />
  </section>
}

function SetMembership() {
  const nums = [3, 1, 3, 2]
  const present = new Set(nums)
  return <>
    <p>Values seen: {[...present].join(', ')}. Check 1 to {nums.length}:</p>
    <p>{Array.from({ length: nums.length }, (_, i) => i + 1).map(v => <span key={v} style={{ marginRight: 8 }}>{v}: {present.has(v) ? 'present' : 'missing'}</span>)}</p>
  </>
}

// Every frame of the chosen phase, each with the code sentence that produced it.
function ImplementationFrames({ run, id }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <Board cells={frame.cells} original={run.input} source={frame.k ?? -1} target={frame.t ?? -1} missing={id === 'impl-collect' && frame.result.includes(frame.v) ? frame.t : -1} />
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <ImplementationFrames run={run} id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-value-position') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ValuePosition />
  </>

  if (id === 'req-negate-marks') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NegateMark run={run} />
  </>

  if (id === 'req-repeat-no-change') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RepeatNoChange run={run} />
  </>

  if (id === 'req-missing-positive') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MissingPositive run={run} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'alt-membership') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SetMembership />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
