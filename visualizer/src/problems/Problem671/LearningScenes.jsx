// Guided-story scenes for Problem 671. Every beat is a real trace frame from algorithm.js.
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'

// Story scene ids map to trace phases. 'inspect' shows nodes equal to the minimum that the walk passes
// through; 'update' shows candidates above the minimum, where the branch stops.
const PHASES_OF_SCENE = {
  start: ['start'],
  inspect: ['visit'],
  visit: ['visit'],
  update: ['candidate'],
  candidate: ['candidate'],
  done: ['done'],
}

const EMPTY_NOTE = {
  inspect: 'Only the root equals the minimum here, so the walk passes through no other node.',
  update: 'No node holds a value above the minimum, so no candidate is ever recorded.',
}

const PHASE_NOTE = {
  start: 'The walk keeps one number: the smallest value seen so far that is strictly above the root.',
  visit: 'A node equal to the minimum tells us nothing new, but a larger value may still sit beneath it.',
  candidate: 'Values only grow going down, so this node is the best its branch can offer and its children are skipped.',
  done: 'With every branch either finished or cut short, the recorded candidate is the answer.',
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames)) return []
  const phases = PHASES_OF_SCENE[scene.id]
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  if (!frames.length) {
    return [{ title: scene.title, narration: EMPTY_NOTE[scene.id] ?? 'This input has no step for this scene.', frame: null }]
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${PHASE_NOTE[frame.phase] ?? ''}`.trim(),
    frame,
  }))
}

export default function LearningScenes({ beat, run }) {
  if (!run) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const roles = {}
  if (frame.node !== null && frame.node !== undefined) roles[frame.node] = frame.phase === 'candidate' ? 'candidate' : 'current'
  const secondText = frame.second === -1 ? 'none yet' : frame.second
  return <>
    <BinaryTreeLane title="Special tree" root={run.root} roles={roles} note={`minimum ${frame.first} · second so far ${secondText}`} />
    {frame.compare && <p role="status">
      {frame.compare.left.label} <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <strong>{frame.compare.right.value}</strong>: {frame.compare.verdict}
    </p>}
    {frame.phase === 'done' && <p role="status">Answer: <strong>{frame.result}</strong>{frame.result === -1 ? ' (no value above the minimum)' : ''}.</p>}
  </>
}
