// Scenes for the guided story. Every picture is drawn from frames produced by buildTrace, so it matches the code line it sits beside.
import { buildTrace, parseInput } from './algorithm'

// Narration for each scene. Each beat is a short paragraph in our own words.
export const SCENE_TEXT = {
  'input-output': 'The input is an array of integers, plus two limits: k is the largest index distance allowed, and t is the largest value gap allowed. The output is true when two different indices are within k of each other and their values differ by at most t.',
  'req-window': 'Only indices that are at most k apart can pair, so the code keeps a window of the most recent indices. Every new position is compared only with the indices currently in that window.',
  'impl-start': 'First the code checks t. A value gap can never be below zero, so a negative t means no pair can qualify and the function returns false straight away.',
  'impl-drop': 'When the current index i is more than k positions past the oldest window entry, that old index is too far away for any later position. The code removes it from the window.',
  'impl-compare': 'For every index j still in the window, the code computes the value gap |nums[i] − nums[j]| and checks whether it is at most t. Each comparison either stops the search with true or moves on to the next j.',
  'impl-add': 'When no window index matched, index i joins the window so that later positions can compare against it.',
  'impl-match': 'The comparison passed, so the two indices are within k of each other and their values are within t. The function returns true and the loop stops.',
  'impl-done': 'Every index has been processed and no qualifying pair appeared, so the function returns false.',
  'expected-answer': 'The answer is true only when a single qualifying pair exists. The window keeps the search to the last k indices, so pairs that are too far apart in position are never compared.',
  'edge-negative-t': 'When t is negative the function stops at the very first check. The example below shows that no comparison runs at all.',
  'edge-zero-k': 'When k is 0 the window can never hold an index for a different position, because the distance must be at most 0. Every index is dropped before the next one is compared, so the answer is false.',
}

// Scene list in story order. Each id maps to a block in LearningScenes and in getLearningSteps.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-window', title: 'Window of k indices' },
  { id: 'impl-start', title: 'Check t' },
  { id: 'impl-drop', title: 'Drop an old index' },
  { id: 'impl-compare', title: 'Compare values' },
  { id: 'impl-add', title: 'Add the index' },
  { id: 'impl-match', title: 'Pair found' },
  { id: 'impl-done', title: 'No pair' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'edge-negative-t', title: 'Negative t' },
  { id: 'edge-zero-k', title: 'k = 0' },
]

// Authored inputs for the edge scenes. The results come from the solver, not from this list.
const EDGE_EXAMPLES = {
  'edge-negative-t': { label: 'Negative t', input: '[1,2] k=1 t=-1' },
  'edge-zero-k': { label: 'k = 0', input: '[3,3,7] k=0 t=0' },
}

// Authored sample for scenes that need a run which reaches a given frame.
const SAMPLE_INPUT = '[4,8,15,16,4] k=2 t=3'

// Maps each implementation scene to the frames it shows.
const FRAME_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-drop': frame => frame.phase === 'remove',
  'impl-compare': frame => frame.phase === 'scan' || frame.phase === 'match',
  'impl-add': frame => frame.phase === 'add',
  'impl-match': frame => frame.phase === 'match',
  'impl-done': frame => frame.phase === 'done',
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

// Story steps for one scene. Implementation scenes return one step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// One array row. The window, the current index, the compared index and a removed index each have their own colour.
function ArrayRow({ nums, frame }) {
  const inWindow = new Set(frame.window)
  return <div aria-label="Array with index window" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {nums.map((value, index) => {
      const current = index === frame.i
      const compared = index === frame.j
      const removed = index === frame.removed
      const background = compared ? '#fde68a' : inWindow.has(index) ? '#dbeafe' : 'var(--surface)'
      return <div key={index} style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 40, padding: '4px 6px',
        borderRadius: 6, border: removed ? '1px dashed var(--border)' : '1px solid var(--border)',
        background, color: '#0f172a', opacity: removed ? 0.6 : 1,
        outline: current ? '2px solid #f59e0b' : 'none', outlineOffset: 1,
      }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{index}</span>
        <strong style={{ fontFamily: 'monospace' }}>{value}</strong>
      </div>
    })}
  </div>
}

// The comparison line for one frame, written as the code computes it.
function CompareLine({ frame, nums, t }) {
  if (frame.phase === 'scan' || frame.phase === 'match') {
    return <p style={{ fontFamily: 'monospace', margin: 0 }}>
      |nums[{frame.i}] − nums[{frame.j}]| = |{nums[frame.i]} − {nums[frame.j]}| = <b>{frame.diff}</b> {frame.diff <= t ? `≤ ${t}: qualifies` : `> ${t}: too far in value`}
    </p>
  }
  if (frame.i != null && frame.i >= 0 && frame.i < nums.length) {
    return <p style={{ fontFamily: 'monospace', margin: 0 }}>Current value nums[{frame.i}] = {nums[frame.i]}</p>
  }
  return null
}

// Draws one frame: the array, the comparison and the frame's own explanation.
function FrameCard({ frame, nums, t }) {
  return <figure style={{ margin: '8px 0' }}>
    <ArrayRow nums={nums} frame={frame} />
    <CompareLine frame={frame} nums={nums} t={t} />
    <figcaption>{frame.message}</figcaption>
  </figure>
}

// Finds the first frame matching test in the run. If the run never reaches it, uses the authored sample instead.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return { nums: run.input.nums, t: run.input.t, frame: own }
  const sample = traceFor(fallbackInput)
  return { nums: sample.input.nums, t: sample.input.t, frame: sample.frames.find(test) }
}

// Shows the window for the first index that already has earlier entries in its window.
function WindowExample({ run }) {
  const { nums, t, frame } = pickFrame(run, f => f.phase === 'loop' && f.window.length > 0, SAMPLE_INPUT)
  if (!frame) return null
  return <>
    <p>The window before index {frame.i} holds indices {frame.window.join(', ')}.</p>
    <FrameCard frame={frame} nums={nums} t={t} />
  </>
}

// Renders the frames of one implementation scene for the current run.
function FrameList({ run, scene }) {
  const filter = FRAME_FILTERS[scene.id]
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <FrameCard frame={frame} nums={run.input.nums} t={run.input.t} />
  </li>)}</ol>
}

// Shows a small edge input and the frames it produces.
function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: {sample.input.nums.join(', ')} with k = {sample.input.k} and t = {sample.input.t}</p>
    {sample.frames.map((frame, index) => <FrameCard key={index} frame={frame} nums={sample.input.nums} t={sample.input.t} />)}
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_FILTERS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} scene={scene} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'req-window') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WindowExample run={run} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
