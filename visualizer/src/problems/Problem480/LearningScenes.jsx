// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Own sample inputs, used when the current run does not reach a scene's frame.
const SAMPLE = '{"nums":[5,1,9,3,3,8],"k":4}'

export const edgeExamples = [
  { sceneId: 'edge-one-value', label: 'One value, k = 1', input: '{"nums":[10],"k":1}' },
  { sceneId: 'edge-window-one', label: 'Window of size 1', input: '{"nums":[4,-2,7],"k":1}' },
  { sceneId: 'edge-equal-values', label: 'Equal values', input: '{"nums":[6,6,6,6],"k":2}' },
  { sceneId: 'edge-expiring-max', label: 'The window maximum expires', input: '{"nums":[2,8,5,1,9],"k":3}' },
]

// Implementation scenes show the trace frames of one phase of the solver.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-insert': frame => frame.phase === 'insert',
  'impl-expire': frame => frame.phase === 'expire',
  'impl-rebalance': frame => frame.phase === 'rebalance',
  'impl-median': frame => frame.phase === 'median',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Create two empty heaps and an empty table of values waiting for deletion.',
  'impl-insert': 'The new value is compared with the top of small. At most that top, it joins small; otherwise it joins large.',
  'impl-expire': 'The value that just left the window is recorded as waiting for deletion. Its physical copy stays in a heap until it reaches a top.',
  'impl-rebalance': 'Tops move between the heaps until small holds the lower half of the live values.',
  'impl-median': 'Once the first window is full, the median is read from the tops of the heaps.',
  'impl-done': 'The last window has been handled, so the list of medians is complete.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with an array nums and a window size k. The output is one median for each run of k consecutive values, in order from left to right.',
  'expected-answer': 'Each window is the k values that are inside the array at one moment. Its median is the middle value when the window is sorted, or the average of the two middle values when k is even.',
  'req-window': 'The window slides one position at a time: one value enters on the right and one leaves on the left. The first median can only be read once k values have entered.',
  'req-median-rule': 'For an odd window, the median is the middle value of the sorted window. For an even window, it is the average of the two middle values. Sorting each window from scratch is correct but slow, so the walkthrough keeps the order in two heaps instead.',
  'req-lazy-deletion': 'A heap cannot remove an arbitrary value cheaply. When a value leaves the window, it is recorded as waiting for deletion and removed only when it reaches the top of its heap. Until then it still sits inside the heap, which is why the live sizes are shown separately.',
  'intuition-two-heaps': 'small is a max-heap holding the lower half of the window, so its top is the largest of the lower values. large is a min-heap holding the upper half, so its top is the smallest of the upper values. The median lives at one or both of these tops.',
  'intuition-balance': 'The heaps must stay balanced: small holds ceil(window size / 2) live values, and every value in small is at most every value in large. Moving one top from one heap to the other restores this after each change.',
  'impl-start': null,
  'impl-insert': null,
  'impl-expire': null,
  'impl-rebalance': null,
  'impl-median': null,
  'impl-done': null,
  'edge-one-value': 'With one value and k = 1, the only window is that value, so its median is the value itself. This checks the case where both heaps are used only once.',
  'edge-window-one': 'With k = 1, every window holds one value, so the output is the array itself. Each value leaves the window as the next one arrives, so lazy deletion runs on almost every step.',
  'edge-equal-values': 'When every value is the same, every window has the same median. Duplicate values can sit in both heaps, so the deletion counts must match the right copy.',
  'edge-expiring-max': 'The value leaving the window may be the largest one, which sits at the top of large. It is marked and removed when it reaches that top, and the median is then read from the new tops.',
  'alt-sorted-window': 'Sort a copy of every window and read the middle. The answers are correct, but each window costs a full sort, so the total work grows with n times k log k.',
  'alt-one-heap': 'A single heap cannot give both middle values, because the median needs the largest of the lower half and the smallest of the upper half at the same time. Two heaps provide both.',
  'chosen-strategy': 'Two heaps with lazy deletion update each window in O(log k) time, and every value is inserted and deleted at most once. The total time is O(n log k) with O(k) space.',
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

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

const CELL = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, padding: '4px 6px',
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)',
}
const TOP = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const STALE = { opacity: 0.55, textDecoration: 'line-through' }
const IN_WINDOW = { borderColor: 'var(--primary)', borderWidth: 2, fontWeight: 700 }
const OUT_OF_WINDOW = { opacity: 0.5 }

// A heap in array order. Index 0 is the top. Values waiting for deletion are struck through.
function HeapCells({ label, items, marked, empty }) {
  if (!items.length) return <p><em>{empty}</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {items.map((value, index) => {
      const stale = marked.has(value)
      return <span key={index} style={{ ...CELL, ...(index === 0 ? TOP : null), ...(stale ? STALE : null) }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index === 0 ? 'top' : stale ? 'marked' : ''}</small>
      </span>
    })}
  </div>
}

// The array with the current window highlighted. Values outside the window are faded.
function WindowStrip({ nums, start, end, now }) {
  return <div aria-label="Array and window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {nums.map((value, index) => {
      const inWindow = start !== null && start !== undefined && index >= start && index <= end
      const style = inWindow ? IN_WINDOW : start === null || start === undefined ? null : OUT_OF_WINDOW
      return <span key={index} style={{ ...CELL, ...style, ...(index === now ? { outline: '2px solid var(--primary)' } : null) }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// One frame of the solver: the window, both heaps with their live sizes, and the pending deletions.
function FrameCard({ frame, nums }) {
  const marked = new Set(frame.delayed.map(entry => entry.value))
  const compare = frame.compare
  return <li>
    <p>{frame.message}</p>
    {frame.windowStart !== null && <WindowStrip nums={nums} start={frame.windowStart} end={frame.windowEnd} now={frame.i} />}
    {compare && <p>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}. {compare.verdict}</p>}
    <p>small (max-heap), {frame.smallSize} live:</p>
    <HeapCells label="small heap" items={frame.small} marked={marked} empty="empty" />
    <p>large (min-heap), {frame.largeSize} live:</p>
    <HeapCells label="large heap" items={frame.large} marked={marked} empty="empty" />
    {frame.delayed.length > 0 && <p>Waiting for deletion: {frame.delayed.map(entry => `${entry.value} × ${entry.count}`).join(', ')}</p>}
    {frame.median !== null && <p>Median: <output>{frame.median}</output></p>}
  </li>
}

// Finds the first frame matching test in the run. If the run never reaches it, uses the own sample run instead.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { frame: own, nums: run.input.nums, frames: run.frames }
  const sample = traceFor(SAMPLE)
  return { frame: sample.frames.find(test), nums: sample.input.nums, frames: sample.frames }
}

function Outcome({ run }) {
  return <>
    <WindowStrip nums={run.input.nums} start={null} end={null} now={null} />
    <p>Window size k = {run.input.k}. Medians: <output>{run.result.length ? `[${run.result.join(', ')}]` : 'none'}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <WindowStrip nums={sample.input.nums} start={null} end={null} now={null} />
    <p>Window size k = {sample.input.k}. Medians: <output>{`[${sample.result.join(', ')}]`}</output></p>
  </section>
}

// Shows the sorted window of the first median, so the middle value is visible.
function MedianRule({ run }) {
  const { frame, nums } = pickFrame(run, entry => entry.phase === 'median')
  if (!frame) return null
  const sorted = nums.slice(frame.windowStart, frame.windowEnd + 1).sort((a, b) => a - b)
  const k = frame.k
  const middle = k % 2 === 1 ? [(k - 1) / 2] : [k / 2 - 1, k / 2]
  return <>
    <ol aria-label="Sorted window" style={{ display: 'flex', gap: 4, listStyle: 'none', padding: 0, flexWrap: 'wrap' }}>
      {sorted.map((value, index) => <li key={index} style={{ ...CELL, ...(middle.includes(index) ? TOP : null) }}>{value}</li>)}
    </ol>
    <p>{k % 2 === 1
      ? `The window has ${k} values, so the median is the middle one: ${sorted[middle[0]]}.`
      : `The window has ${k} values, so the median is the average of ${sorted[middle[0]]} and ${sorted[middle[1]]}: ${frame.median}.`}</p>
  </>
}

// The value that left the window is still inside a heap. It is only marked here.
function LazyDeletion({ run }) {
  const { frame, nums } = pickFrame(run, entry => entry.phase === 'expire')
  if (!frame) return null
  return <ol>
    <FrameCard frame={frame} nums={nums} />
  </ol>
}

// The tops of the two heaps give the median, so the middle values are always at hand.
function TwoTops({ run }) {
  const { frame, nums } = pickFrame(run, entry => entry.phase === 'median')
  if (!frame) return null
  return <ol>
    <FrameCard frame={frame} nums={nums} />
  </ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <FrameCard key={index} frame={frame} nums={run.input.nums} />)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-window') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WindowStrip nums={run.input.nums} start={0} end={run.input.k - 1} now={run.input.k - 1} />
  </>

  if (id === 'req-median-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MedianRule run={run} />
  </>

  if (id === 'req-lazy-deletion') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LazyDeletion run={run} />
  </>

  if (id === 'intuition-two-heaps' || id === 'intuition-balance' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TwoTops run={run} />
  </>

  if (id === 'alt-sorted-window' || id === 'alt-one-heap') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
