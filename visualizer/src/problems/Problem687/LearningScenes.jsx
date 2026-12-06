// Scenes for the guided story. Every picture is drawn from the trace frames that buildTrace records.
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'

// Story scene ids mapped onto trace frames. "inspect" shows every node visit; "update" shows only the
// visits where the path through the node beat the previous best. Unknown scene ids show the whole trace.
const SELECT = {
  start: frame => frame.phase === 'start',
  inspect: frame => frame.phase === 'node',
  update: frame => frame.phase === 'node' && frame.improved,
  done: frame => frame.phase === 'done',
}

function side(name, id, arm) {
  if (id === null || id === undefined) return `There is no ${name} child, so the ${name} arm is 0.`
  return arm > 0
    ? `The ${name} child carries the same value, so its arm grows by one edge to ${arm}.`
    : `The ${name} child holds a different value, so the ${name} arm stops at 0.`
}

function narrate(frame) {
  if (frame.phase === 'start') return 'No node has been visited yet and the best path is 0 edges. Children are finished before their parent, so each node will already know how far equal values reach below it.'
  if (frame.phase === 'done') return `The root has returned, so every node has been checked as a turning point. The longest run of equal values is ${frame.best} edge(s).`
  const verdict = frame.improved
    ? `That beats the previous best of ${frame.prevBest}, so the best becomes ${frame.best}.`
    : `That does not beat the best of ${frame.prevBest}, so the best stays.`
  return `Node ${frame.value}: ${side('left', frame.leftId, frame.fromLeft)} ${side('right', frame.rightId, frame.fromRight)} Joining both arms makes a path of ${frame.through} edge(s) that turns here. ${verdict} Only the longer arm, ${Math.max(frame.fromLeft, frame.fromRight)}, is handed up, because a parent can continue just one side.`
}

function titleFor(scene, frame) {
  if (frame.phase === 'node') return `${scene.title}: node ${frame.value}`
  return scene.title
}

// Beats for one scene: each beat pairs a title and narration with the trace frame it shows.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run) return []
  const pick = SELECT[scene.id]
  const frames = pick ? run.frames.filter(pick) : run.frames
  if (!frames.length) return [{ title: scene.title, narration: scene.id === 'update' ? 'No node produced a path longer than 0 edges for this input, so the best never changed.' : 'This scene has no trace frames for this input.' }]
  return frames.map(frame => ({ title: titleFor(scene, frame), narration: narrate(frame), frame }))
}

export default function LongestUnivaluePathScene({ beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames.at(-1)
  const tags = {}
  Object.entries(frame.arms || {}).forEach(([id, length]) => { tags[id] = `arm ${length}` })
  const roles = {}
  if (frame.phase === 'node') {
    if (frame.leftId !== null && frame.leftId !== undefined) roles[frame.leftId] = frame.fromLeft > 0 ? 'match' : 'pruned'
    if (frame.rightId !== null && frame.rightId !== undefined) roles[frame.rightId] = frame.fromRight > 0 ? 'match' : 'pruned'
  }
  if (frame.node !== null && frame.node !== undefined) roles[frame.node] = frame.phase === 'done' ? 'match' : 'active'
  const note = frame.phase === 'node'
    ? `arms ${frame.fromLeft} + ${frame.fromRight} = ${frame.through}; best ${frame.best}`
    : `best ${frame.best} edge(s)`
  return <>
    <BinaryTreeLane title="Equal-value arms" root={run.root} roles={roles} tags={tags} note={note} />
    <output aria-label="Longest path so far">Longest equal-value path so far: {frame.best} edge(s)</output>
  </>
}
