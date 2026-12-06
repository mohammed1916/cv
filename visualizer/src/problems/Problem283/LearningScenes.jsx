// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

export const SCENE_TEXT = {
  'input-output': 'The input is an array of integers. The output is the same array changed in place so that every zero sits at the end and the non-zero values keep their original order. No copy of the array is made.',
  'req-order': 'Only the zeroes move. Non-zero values keep their relative order, so 4 stays before 8 if 4 came first in the input.',
  'init-k': 'Before the loop starts, k is 0. The positions before k will hold the non-zero values seen so far, in order, so k is the next free slot for a non-zero value.',
  'scan-i': 'The loop reads nums[i] from left to right. A non-zero value must move to the slot at k, because that is where the finished non-zero prefix ends.',
  'skip-zero': 'When nums[i] is zero, the condition nums[i] ≠ 0 fails. The zero stays where it is and k does not move, so later non-zero values can still take its place.',
  'swap-step': 'The swap exchanges nums[k] and nums[i]. The non-zero value moves forward to k and the zero moves back to position i. When k and i are the same index, nothing visibly changes.',
  'advance-k': 'After the swap, the slot at k holds a non-zero value, so k moves one place to the right and is ready for the next non-zero value.',
  'done': 'The loop has read every index. Every non-zero value is before k, and every zero is after k, which is the required in-place result.',
}

// The steps that a learning scene replays from the trace. Each keeps the matching phase of the trace.
export const IMPLEMENTATION_FILTERS = {
  'init-k': frame => frame.phase === 'init',
  'scan-i': frame => frame.phase === 'scan',
  'skip-zero': frame => frame.phase === 'skip',
  'swap-step': frame => frame.phase === 'swap',
  'advance-k': frame => frame.phase === 'advance',
  'done': frame => frame.phase === 'done',
}

// Pseudocode line each scene is about, so the picture and the highlighted code line agree.
export const SCENE_CODE_LINE = {
  'init-k': 2,
  'scan-i': 4,
  'skip-zero': 4,
  'swap-step': 5,
  'advance-k': 6,
  'done': 7,
}

export const edgeExamples = [
  { sceneId: 'req-order', label: 'Example with two zeroes in the middle', input: '[0, 5, 0, 7, 2]' },
]

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// The array as cells. i and k are marked, zeroes are shaded, and the finished tail is labelled.
function ArrayStrip({ frame, label }) {
  const { arr, i, k } = frame
  const done = frame.phase === 'done'
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((value, index) => {
      const isI = index === i
      const isK = index === k
      const background = isI ? '#fde68a' : isK ? '#bfdbfe' : value === 0 ? '#e5e7eb' : 'var(--surface)'
      const border = isI ? '2px solid #d97706' : isK ? '2px solid #2563eb' : '1px solid var(--border)'
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 40 }}>
        <span style={{ minWidth: 40, textAlign: 'center', padding: '8px 6px', borderRadius: 6, border, background, color: '#0f172a', fontWeight: 700, fontFamily: 'monospace', opacity: done && index >= k ? 0.85 : 1 }}>{value}</span>
        <small style={{ fontWeight: 700, minHeight: 14, color: 'var(--text-muted)' }}>{isI ? 'i' : ''}{isI && isK ? ' · ' : ''}{isK ? 'k' : ''}</small>
      </div>
    })}
  </div>
}

// The comparison the code line makes, written out as values.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p>
    <output>{left.label} = {left.value}</output> {op} <output>{right.label} = {right.value}</output>. {verdict}
  </p>
}

// Shows a fixed example run so the scene never depends on a choice the learner has not made.
function SampleFrames({ scene, run, filter }) {
  const source = run?.frames?.length ? run : traceFor('[0, 1, 0, 3, 12]')
  const frames = source.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <ArrayStrip frame={frame} label={`${scene.title} state ${index + 1}`} />
    <Compare frame={frame} />
  </li>)}</ol>
}

function Outcome({ run }) {
  const finalFrame = run.frames[run.frames.length - 1]
  return <>
    <ArrayStrip frame={finalFrame} label="Array after the run" />
    <p>Result for the current input: <output>[{run.result.join(', ')}]</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <p><small>Pseudocode line {SCENE_CODE_LINE[id]}</small></p>
    <SampleFrames scene={scene} run={run} filter={IMPLEMENTATION_FILTERS[id]} />
  </>

  if (id === 'input-output' || id === 'req-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run ? <Outcome run={run} /> : null}
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
