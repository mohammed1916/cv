// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample input for scenes that need a run when the current input has none of the needed frame.
const SAMPLE_INPUT = '{"nums":[3,3,1,5,2,4,4]}'

export const SCENE_TEXT = {
  'input-output': 'The input is an object with one field nums, a list of integers. The output is the same list rearranged so that nums[0] < nums[1] > nums[2] < nums[3] and so on. Any arrangement that meets this pattern is accepted.',
  'expected-answer': 'The answer is a rearrangement of the same values, with no value added or lost. Each even position must be strictly smaller than the position after it, and each odd position must be strictly larger than the position after it.',
  'req-strict': 'The inequalities are strict, so two equal neighbours are not allowed. Equal values must therefore be placed so that they never sit side by side in the wrong direction. The method below keeps equal values on opposite sides of the split.',
  'impl-sort-split': 'Sorting a copy puts the values in order, and the middle index splits them into a low half and a high half. Each half is reversed, so its largest value is at the front and is used first.',
  'impl-place': 'Walk the output from left to right. Even indices take the next value from the small half, and odd indices take the next value from the large half. Each pick is shown in the output row with the half it came from.',
  'impl-done': 'Every position has been filled, so the output alternates low, high, low, high. The output row is the answer for this input.',
  'intuition-equal-split': 'Equal values can appear in both halves, but they never meet as a pair that breaks the pattern. The small half is the lower part of the sorted list, and the large half holds the larger values, so a low slot always receives a value no larger than its high neighbours.',
  'chosen-strategy': 'The solution sorts once, splits at the middle, and interleaves the reversed halves. It takes O(n log n) time because of the sort and O(n) space for the halves and the output. A simpler swap-based idea is harder to prove correct when values repeat.',
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  low: { background: '#bae6fd', color: '#0c4a6e' },
  high: { background: '#fecdd3', color: '#881337' },
  write: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  empty: { background: 'transparent', color: 'var(--text-muted, #64748b)', borderStyle: 'dashed' },
}

// A row of values. Each cell has a visual state and an optional caption under it.
function ValueRow({ label, cells }) {
  if (!cells.length) return <p><em>{label}: used up</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '6px 0' }}>
    <span style={{ minWidth: 84, fontWeight: 600 }}>{label}</span>
    {cells.map((cell, index) => <span key={index} style={{ ...CELL.base, ...CELL[cell.state] }}>
      <span>{cell.value === null ? '·' : cell.value}</span>
      {cell.caption && <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>}
    </span>)}
  </div>
}

// The sorted values, with the split drawn after the middle index.
function SplitView({ run, frame }) {
  const mid = Math.floor((run.input.nums.length - 1) / 2)
  const ordered = frame.ordered
  return <>
    <ValueRow label="input" cells={run.input.nums.map(value => ({ value, state: 'plain' }))} />
    <ValueRow label="sorted" cells={ordered.map((value, i) => ({ value, state: 'plain', caption: i === mid ? 'middle' : '' }))} />
    <ValueRow label="small half" cells={frame.small.map(value => ({ value, state: 'low' }))} />
    <ValueRow label="large half" cells={frame.large.map(value => ({ value, state: 'high' }))} />
  </>
}

// One placement step: the output row with the current index written, and the halves after the pick.
function PlacementView({ run, frame }) {
  const cells = frame.result.map((value, i) => ({
    value,
    state: i === frame.index ? 'write' : value === null ? 'empty' : i % 2 === 0 ? 'low' : 'high',
    caption: i === frame.index ? frame.slot : i % 2 === 0 ? 'low' : 'high',
  }))
  return <>
    <ValueRow label="output" cells={cells} />
    <ValueRow label="small left" cells={frame.small.map(value => ({ value, state: 'low' }))} />
    <ValueRow label="large left" cells={frame.large.map(value => ({ value, state: 'high' }))} />
  </>
}

// Output row with all values in place, which is the wiggle order.
function FinalView({ frame }) {
  const cells = frame.result.map((value, i) => ({ value, state: i % 2 === 0 ? 'low' : 'high', caption: i % 2 === 0 ? 'low' : 'high' }))
  return <ValueRow label="output" cells={cells} />
}

// Shows the input and the answer, so the reader can compare them in every text scene.
function Overview({ run }) {
  const final = run.frames[run.frames.length - 1]
  return <>
    <ValueRow label="input" cells={run.input.nums.map(value => ({ value, state: 'plain' }))} />
    <ValueRow label="answer" cells={final.result.map((value, i) => ({ value, state: i % 2 === 0 ? 'low' : 'high' }))} />
  </>
}

// Returns the run for a scene. When the current run has no placement frame it uses the authored sample.
function runWithFrames(run) {
  if (run?.frames?.some(f => f.phase === 'process')) return run
  return buildTrace(parseInput(SAMPLE_INPUT))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (scene.id === 'impl-sort-split') {
    const frame = run.frames.find(f => f.phase === 'init')
    return frame ? [{ title: scene.title, narration: `${text} ${frame.message}`, frame }] : []
  }
  if (scene.id === 'impl-place') {
    return run.frames.filter(f => f.phase === 'process').map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  if (scene.id === 'impl-done') {
    const frame = run.frames.find(f => f.phase === 'done')
    return frame ? [{ title: scene.title, narration: `${text} ${frame.message}`, frame }] : []
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id]

  if (id === 'impl-sort-split') {
    const frame = run.frames.find(f => f.phase === 'init')
    return <>
      <p>{text}</p>
      {frame && <SplitView run={run} frame={frame} />}
    </>
  }

  if (id === 'impl-place') {
    const source = runWithFrames(run)
    const steps = source.frames.filter(f => f.phase === 'process')
    return <>
      <p>{text}</p>
      <ol>{steps.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <PlacementView run={source} frame={frame} />
      </li>)}</ol>
    </>
  }

  if (id === 'impl-done') {
    const frame = run.frames.find(f => f.phase === 'done')
    return <>
      <p>{text}</p>
      {frame && <FinalView frame={frame} />}
    </>
  }

  if (id === 'input-output' || id === 'expected-answer' || id === 'req-strict') {
    return <>
      <p>{text}</p>
      <Overview run={run} />
    </>
  }

  if (text) return <p>{text}</p>
  return null
}
