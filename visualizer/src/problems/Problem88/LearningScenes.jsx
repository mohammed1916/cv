// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-two-sections', 'req-no-overwrite', 'edge-empty-second', 'edge-empty-first', 'edge-equal-values', 'edge-drain', 'edge-nums1-left'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-back-slots', 'intuition-pointer-order'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-sort-all', 'alt-shift-forward'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-compare', 'impl-place-nums1', 'impl-place-nums2', 'impl-drain', 'impl-done'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
export const edgeExamples = [
  { sceneId: 'edge-empty-second', label: 'Second list is empty', input: '{"nums1":[1,2,3],"m":3,"nums2":[],"n":0}' },
  { sceneId: 'edge-empty-first', label: 'First list has no real values', input: '{"nums1":[0],"m":0,"nums2":[7],"n":1}' },
  { sceneId: 'edge-equal-values', label: 'Equal values', input: '{"nums1":[1,1,0],"m":2,"nums2":[1],"n":1}' },
  { sceneId: 'edge-drain', label: 'nums1 runs out first', input: '{"nums1":[5,0,0],"m":1,"nums2":[1,2],"n":2}' },
  { sceneId: 'edge-nums1-left', label: 'nums2 runs out first', input: '{"nums1":[1,2,6,0],"m":3,"nums2":[4],"n":1}' },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-place-nums1': frame => frame.phase === 'place_nums1',
  'impl-place-nums2': frame => frame.phase === 'place_nums2',
  'impl-drain': frame => frame.phase === 'drain',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Set i to the last real value of nums1, j to the last value of nums2, and k to the last slot.',
  'impl-compare': 'Compare the two largest unread values, nums1[i] and nums2[j], while both pointers are still valid.',
  'impl-place-nums1': 'The nums1 value is at least the nums2 value, so it is copied to slot k and i moves left.',
  'impl-place-nums2': 'The nums2 value is larger, so it is copied to slot k and j moves left.',
  'impl-drain': 'nums1 has no unread values left, so the remaining nums2 values are copied into the front slots.',
  'impl-done': 'Every slot is written. Any nums1 values left at the front were already in their final places.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with nums1, m, nums2 and n. nums1 holds m sorted values followed by n free slots, and nums2 holds n sorted values. The output is nums1 itself, changed so that all m + n values are sorted.',
  'expected-answer': 'The answer is the sorted union of the real values of both lists. It must be written into nums1 without a separate output array, so the picture shows the final contents of nums1 for the current input.',
  'req-two-sections': 'nums1 has two sections: the first m positions hold real values, and the last n positions are free. Only the free slots can be written at the start without losing data. The second list is read and never changed.',
  'req-no-overwrite': 'A slot can be written only when its old value is no longer needed. Writing from the back guarantees this, because the slot being written is always at or after every unread value of nums1.',
  'edge-empty-second': 'With nums2 empty, there is nothing to merge. The loop never runs and nums1 is returned unchanged. This checks that the code does not read nums2 when n is zero.',
  'edge-empty-first': 'With m equal to zero, nums1 has no real values, so every value comes from nums2. The first list is all free slots and the copy loop fills them in order.',
  'edge-equal-values': 'When a value in nums1 equals a value in nums2, the code takes the nums1 value first. Either choice gives a sorted result, and the equal values sit next to each other.',
  'edge-drain': 'Here the 5 in nums1 is larger than both values of nums2, so it fills the last slot first. Then nums1 has no unread values, and the rest of nums2 is copied in. The second loop is what finishes this case.',
  'edge-nums1-left': 'Here nums2 runs out first, so the loop stops. The values 1 and 2 at the front of nums1 were never moved, because they are already in their final places.',
  'intuition-back-slots': 'The free slots at the end of nums1 are large enough for every value of nums2. Filling from the back therefore never removes a value that still has to be read.',
  'intuition-pointer-order': 'The three pointers move in one direction only. Each step writes one slot and moves one pointer, so the number of steps equals the number of slots.',
  'alt-sort-all': 'Copy nums2 into the free slots and sort all of nums1 again. This is correct, but it ignores the fact that both halves are already sorted, so it does more work than needed.',
  'alt-shift-forward': 'Merge from the front by shifting the real values of nums1 to make room for each value of nums2. Every insertion may move many values, so the work can grow with m times n.',
  'chosen-strategy': 'The back-to-front merge reads each value once and writes each slot once. It takes O(m + n) time and uses O(1) extra space, because nothing is copied into a second array.',
}

// Authored edge inputs are parsed by the same code that the solver uses, so the scenes match the run.
export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// One row of nums1 and one row of nums2 for a frame.
// nums1: positions after k are settled (green), positions from i+1 to k are free slots (dashed), positions up to i are unread (blue).
// nums2: positions up to j are unread (red), later positions have been copied (muted).
function Board({ frame, n }) {
  const { a, b, i, j, k, m, written } = frame
  const cell = (value, style, key) => <span key={key} style={{
    minWidth: 32, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
    border: '1px solid var(--border)', ...style,
  }}>{value}</span>
  const nums1Marks = a.map((_, index) => [index === i ? 'i' : null, index === k ? 'k' : null].filter(Boolean).join(' '))
  const nums2Marks = b.map((_, index) => (index === j ? 'j' : ''))
  return <figure aria-label={`Frame ${frame.message}`} style={{ margin: '8px 0' }}>
    <div aria-label="nums1" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end' }}>
      <span style={{ minWidth: 52 }}>nums1</span>
      {a.map((value, index) => {
        const settled = index > k
        const free = index > i && index <= k
        const style = settled
          ? { background: 'var(--success, #dcfce7)', color: 'var(--text)' }
          : free
            ? { background: 'var(--surface)', color: 'var(--text-muted)', borderStyle: 'dashed' }
            : { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
        const highlighted = written === index ? { outline: '3px solid var(--warning, #f59e0b)' } : {}
        return <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          {cell(value, { ...style, ...highlighted }, index)}
          <small>{index}</small>
          <span>{nums1Marks[index]}</span>
        </span>
      })}
    </div>
    <div aria-label="nums2" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', marginTop: 4 }}>
      <span style={{ minWidth: 52 }}>nums2</span>
      {b.slice(0, n).map((value, index) => {
        const style = index <= j
          ? { background: 'var(--danger, #fee2e2)', color: 'var(--text)' }
          : { background: 'var(--surface)', color: 'var(--text-muted)', opacity: 0.5 }
        return <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          {cell(value, style, index)}
          <small>{index}</small>
          <span>{nums2Marks[index]}</span>
        </span>
      })}
    </div>
    <figcaption>i = {i}, j = {j}, k = {k}{m != null ? `, m = ${m}` : ''}</figcaption>
  </figure>
}

// Shows a whole authored run: each frame as a board with its message.
function SampleRun({ input, label }) {
  const sample = traceFor(input)
  return <section aria-label={label}>
    <p><strong>{label}</strong></p>
    <ol>{sample.frames.map((frame, index) => <li key={index}>
      <Board frame={frame} n={sample.input.n} />
      <p>{frame.message}</p>
    </li>)}</ol>
    <p>Result: <output>{`[${sample.result.join(', ')}]`}</output></p>
  </section>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <Board frame={last} n={run.input.n} />
    <p>Result for the current input: <output>{`[${run.result.join(', ')}]`}</output></p>
  </>
}

function EdgeExample({ sceneId }) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  if (!example) return null
  return <SampleRun input={example.input} label={example.label} />
}

function StartBoard({ run }) {
  return <Board frame={run.frames[0]} n={run.input.n} />
}

// Two pictures: the first comparison and the state after the last frame, drawn from the current run.
function RequirementsBoard({ run }) {
  const compare = run.frames.find(frame => frame.phase === 'compare') ?? run.frames[0]
  return <>
    <Board frame={compare} n={run.input.n} />
    <Board frame={run.frames[run.frames.length - 1]} n={run.input.n} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <Board frame={frame} n={run.input.n} />
      <p>{IMPLEMENTATION_TEXT[id]} {frame.message}</p>
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-two-sections' || id === 'req-no-overwrite') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RequirementsBoard run={run} />
  </>

  if (id === 'intuition-back-slots' || id === 'intuition-pointer-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StartBoard run={run} />
  </>

  if (id === 'alt-sort-all' || id === 'alt-shift-forward' || id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}
