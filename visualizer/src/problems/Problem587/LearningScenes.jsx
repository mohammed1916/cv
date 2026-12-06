// Guided-story scenes for Problem 587. Every beat is drawn from a real trace frame in algorithm.js,
// so the picture and the numbers shown always match the scan the solver runs.
import ErectFenceScene from './ErectFenceScene'

// Scene ids are local to this folder. Each text-only scene is an introduction; each trace scene
// replays the frames of one phase of the scan, in order.
const TEXT = {
  'problem-goal': [
    'You are given points on a plane, and you must fence in all of them with a rope.',
    'The fence has to enclose every point, and points that touch the fence count as enclosed.',
    'Your answer is the set of points that sit on that fence.',
  ],
  'intuition-lowest-anchor': [
    'Reason first: the lowest point can never be inside the fence formed by the others, so it is a safe place to start walking around.',
    'Walking around the fence means visiting the other points in order of their angle from that start.',
    'Each new point either bends the fence to the left, which is fine, or bends it sharply back to the right, which means an earlier point was inside.',
  ],
}

const PHASE_OF_SCENE = {
  'find-start': 'find_start',
  'sort-angle': 'sort_angle',
  'check-turn': 'build_hull',
  'pop-inside': 'remove_concave',
  'push-fence': 'add_point',
  'fence-done': 'done',
}

const PHASE_NOTE = {
  find_start: 'Only y and x are compared here, so this step costs one pass over the points.',
  sort_angle: 'Sorting by angle is the only step that costs n log n. The rest of the scan touches each point a constant number of times.',
  build_hull: 'A turn is tested with one cross product, so each test is a single arithmetic check.',
  remove_concave: 'Each point is pushed once and popped at most once, which is why the whole scan stays linear after the sort.',
  add_point: 'Points that stay collinear with the edge are kept, because the fence must enclose them as well.',
  done: 'The stack now lists the fence in order, starting from the anchor point.',
}

// Scene with no trace frames for this input: the beat says so, and frame is null.
function emptyBeat(scene, phase) {
  const label = phase === 'remove_concave'
    ? 'No point was popped for this input: every turn the scan tested was not a right turn.'
    : 'This input does not reach this step.'
  return [{ title: scene.title, narration: label, frame: null }]
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' '), frame: null }]
  if (scene.id === 'short-input') {
    if (!run) return []
    const frame = run.frames.find(f => f.phase === 'done')
    if (!frame || run.input.length > 2) return []
    return [{ title: scene.title, narration: `${frame.message} ${frame.why}`, frame }]
  }
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return [{ title: scene.title, narration: `${scene.title}.`, frame: null }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return emptyBeat(scene, phase)
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${frame.why} ${PHASE_NOTE[phase]}`,
    frame,
  }))
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return <p role="status">Enter valid input to see this scene.</p>
  if (!beat?.frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  return <>
    <ErectFenceScene run={run} step={beat.frame} />
    <p role="status">{beat.narration}</p>
  </>
}
