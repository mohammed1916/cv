// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from an authored sample array that is also traced by the solver.
import { buildTrace } from './algorithm'
import CircularArrayLoopScene from './CircularArrayLoopScene'

const SAMPLE_MIXED = [1, -1, 2, -2]
const SAMPLE_SELF = [3, 1, 1]
const SAMPLE_CYCLE = [2, -1, 1, 2, 2]

const SCENE_TEXT = {
  'input-output': 'The input is a circular array of non-zero integers. Each value is a jump length: a positive value moves forward, a negative value moves backward, and the array wraps around at both ends. The output is true when a cycle exists, false otherwise.',
  'expected-answer': 'A valid cycle moves in one direction only and visits more than one index. If the walk returns to where it started after a single step, that is a self-loop and does not count.',
  'req-same-direction': 'Every step in a cycle must keep one sign. In this sample a forward step lands on a negative value, so the direction changes and the walk from that start is rejected.',
  'req-self-loop': 'A jump can land back on the same index, for example when the length is a multiple of the array size. That is a self-loop, so it does not form a valid cycle.',
  'impl-start': 'Each start index is tried in turn. The direction is fixed from the sign of its value, and both pointers begin on that index.',
  'impl-move': 'Slow takes one allowed step and fast takes two. Both steps must keep the direction and must not be self-loops.',
  'impl-blocked': 'A step is rejected when it would change direction or land on the same index. This start cannot produce a cycle, so the next start is tried.',
  'impl-found': 'Fast moves twice as far as slow, so they can only meet after walking around a cycle. Their meeting proves a same-direction cycle.',
  'impl-done': 'Every start has been tried and none produced a meeting, so the result is false.',
  'intuition-fast-slow': 'Fast gains one index on slow at each round. Inside a cycle they must eventually occupy the same index, which is why meeting is a reliable test.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-move': frame => frame.phase === 'move',
  'impl-blocked': frame => frame.phase === 'blocked',
  'impl-found': frame => frame.phase === 'found',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Choose this start and fix its direction.',
  'impl-move': 'Take the allowed step shown here.',
  'impl-blocked': 'Stop this start because the step is not allowed.',
  'impl-found': 'The pointers meet, so the function returns true.',
  'impl-done': 'No start produced a cycle.',
}

const nextIndex = (nums, index) => {
  const n = nums.length
  return (((index + nums[index]) % n) + n) % n
}

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run.
function pickFrame(run, test, sample) {
  const own = run?.frames?.find(test)
  if (own) return { frames: run.frames, frame: own }
  const traced = buildTrace(sample)
  return { frames: traced.frames, frame: traced.frames.find(test) }
}

// Shows the array as a ring and names the rejected step: a sign change or a self-loop.
function RejectedStep({ frame }) {
  if (!frame) return <p>This step does not run for the current input.</p>
  const { nums } = frame
  // The rejected pointer is whichever of slow or fast has a step that is a self-loop or changes direction.
  const pointer = [frame.slow, frame.fast].find(i => i !== null && (nextIndex(nums, i) === i || (nums[nextIndex(nums, i)] > 0) !== (nums[i] > 0))) ?? frame.slow
  const target = nextIndex(nums, pointer)
  const reason = target === pointer
    ? `index ${pointer} would jump back to itself (a self-loop)`
    : `index ${pointer} (${nums[pointer]}) would land on index ${target} (${nums[target]}), which changes direction`
  return <>
    <CircularArrayLoopScene run={null} step={frame} />
    <p>The rejected step: {reason}.</p>
  </>
}

// Shows the start, the moves, and the meeting for a sample run.
function Walkthrough({ frames, filter }) {
  const picked = frames.filter(filter)
  if (!picked.length) return <p>This step does not run for the current input.</p>
  return <ol>{picked.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <CircularArrayLoopScene run={null} step={frame} />
  </li>)}</ol>
}

// Returns the result of the solver for a sample array, for the outcome scene.
function Outcome({ run }) {
  if (!run) return null
  return <>
    <CircularArrayLoopScene run={run} step={run.frames[run.frames.length - 1]} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run?.frames ?? buildTrace(SAMPLE_CYCLE).frames
    return <Walkthrough frames={frames} filter={IMPLEMENTATION_FILTERS[id]} />
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-same-direction') {
    const { frame } = pickFrame(run, f => f.phase === 'blocked' && nextIndex(f.nums, f.slow) !== f.slow && (f.nums[nextIndex(f.nums, f.slow)] > 0) !== (f.nums[f.slow] > 0), SAMPLE_MIXED)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <RejectedStep frame={frame} />
    </>
  }

  if (id === 'req-self-loop') {
    const { frame } = pickFrame(run, f => f.phase === 'blocked' && nextIndex(f.nums, f.slow) === f.slow, SAMPLE_SELF)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <RejectedStep frame={frame} />
    </>
  }

  if (id === 'intuition-fast-slow') {
    const { frames, frame } = pickFrame(run, f => f.phase === 'found', SAMPLE_CYCLE)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frame ? <CircularArrayLoopScene run={null} step={frame} /> : null}
      <Walkthrough frames={frames} filter={f => f.phase === 'move'} />
    </>
  }

  const text = SCENE_TEXT[id]
  return text ? <p>{text}</p> : null
}
