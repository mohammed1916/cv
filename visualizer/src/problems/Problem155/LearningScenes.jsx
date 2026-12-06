// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Each scene owns one kind of operation. The narration of a scene is taken from the frames of that operation.
const SCENE_FILTERS = {
  'start': frame => frame.phase === 'init',
  'push-value': frame => frame.phase === 'push_start',
  'push-minimum': frame => frame.phase === 'push_min' || frame.phase === 'push_done',
  'pop-step': frame => frame.phase === 'pop',
  'read-top': frame => frame.phase === 'top',
  'read-minimum': frame => frame.phase === 'get_min',
  'finish': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'start': 'Both stacks start empty. One stack holds the values, and the second holds the smallest value at each depth.',
  'push-value': 'A push always places the value on the main stack first. Its minimum is worked out next, from the value and the minimum below it.',
  'push-minimum': 'The new minimum is the smaller of the value and the minimum already on top of the companion stack. That number is stored at the same depth, so every entry remembers the smallest value beneath it.',
  'pop-step': 'A pop removes the top from both stacks together. The minimum that remains on top was stored when the element below was pushed, so it is still correct and no scan is needed.',
  'read-top': 'Reading the top returns the value on the main stack and changes neither stack.',
  'read-minimum': 'The minimum is the top of the second stack, because that entry was computed for the current depth. Nothing is searched.',
  'finish': 'Every operation has been applied in order. The returned values are collected in the order the operations asked for them.',
  'repeated-minima': 'Two equal minima are stored separately, one per depth. Popping the newer one keeps the older one on top, so the minimum is still correct after the pop.',
}

// Authored sample for the repeated-minima edge scene. It is an input of our own, not an official example.
const REPEATED_SAMPLE = '[{"type":"push","val":2},{"type":"push","val":2},{"type":"push","val":5},{"type":"getMin"},{"type":"pop"},{"type":"getMin"}]'

function sampleRun(input = REPEATED_SAMPLE) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  if (scene.id === 'repeated-minima') {
    const sample = sampleRun()
    const steps = sample.frames.filter(frame => frame.phase === 'pop' || frame.phase === 'get_min')
    return steps.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT['repeated-minima']} ${frame.message}`, frame }))
  }
  if (!run) return []
  const filter = SCENE_FILTERS[scene.id]
  if (!filter) return []
  const frames = run.frames.filter(filter)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

// Shows the two stacks bottom to top, so the top entry is on the right.
function Stacks({ stack, minStack, popped }) {
  return <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 12 }}>
    <StackRow label="stack" items={stack} popped={popped} />
    <StackRow label="min_stack" items={minStack} />
  </div>
}

function StackRow({ label, items, popped = [] }) {
  return <div aria-label={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <span style={{ fontSize: 12 }}>{label} (top on right)</span>
    {items.length === 0
      ? <small>empty</small>
      : <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {items.map((value, index) => <span key={index} style={{
          fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)',
          background: index === items.length - 1 ? 'var(--primary)' : 'var(--surface)',
          color: index === items.length - 1 ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{value}</span>)}
      </div>}
    {popped.length > 0 && <small>removed {popped.map(entry => entry.value).join(', ')}</small>}
  </div>
}

// Shows the comparison for the minimum when the frame records one.
function Compare({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}: {compare.verdict}
  </p>
}

function FrameList({ frames }) {
  if (!frames.length) return <p><em>This operation does not run for the current input.</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <Stacks stack={frame.stack} minStack={frame.minStack} popped={frame.popped} />
    <Compare compare={frame.compare} />
    {frame.returned !== null && frame.returned !== undefined && <p>Returned: <output>{frame.returned}</output></p>}
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  if (scene.id === 'repeated-minima') {
    const sample = sampleRun()
    const frames = sample.frames.filter(frame => frame.phase === 'pop' || frame.phase === 'get_min')
    return <>
      <p>{SCENE_TEXT['repeated-minima']}</p>
      <FrameList frames={frames} />
    </>
  }
  const frames = SCENE_FILTERS[scene.id] ? run.frames.filter(SCENE_FILTERS[scene.id]) : []
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <FrameList frames={frames} />
  </>
}
