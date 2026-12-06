// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import RecordStateTable from '../../components/shared/RecordStateTable'

// Scene ids that map onto trace phases. Any other scene id shows every frame of the trace.
const PHASE_OF_SCENE = { start: 'start', serialize: 'serialize', done: 'done' }

const WAITING = 'Nothing has been serialized yet. The walk will reach the leaves first, because a parent cannot be named until its children are.'

function narrate(frame) {
  if (frame.phase === 'start') return WAITING
  if (frame.phase === 'done') return `The walk is finished. ${frame.found.length} root(s) were reported, one for each shape that appeared twice.`
  const value = frame.key.split(',')[0]
  const tally = frame.count === 2
    ? 'This is the second copy of this shape, so the root is reported.'
    : 'This is the first copy of this shape, so it is recorded and we wait for a repeat.'
  return `The subtree at ${value} is now named ${frame.key}, because both of its children were named first. That name has been seen ${frame.count} time(s). ${tally}`
}

// Beats for one scene: each beat pairs a short title and narration with the trace frame it shows.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
  if (!frames.length) return [{ title: scene.title, narration: 'This scene has no trace frames for this input.' }]
  return frames.map(frame => ({ title: scene.title, narration: narrate(frame), frame }))
}

export default function DuplicateSubtreeScene({ beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames.at(-1)
  const roles = {}
  frame.found.forEach(id => { roles[id] = 'found' })
  if (frame.current !== null && frame.current !== undefined) roles[frame.current] = 'current'
  const rows = frame.counts.slice(-6)
  const activeRow = rows.findIndex(row => row.key === frame.key)
  const note = frame.phase === 'done' ? 'done' : frame.phase === 'start' ? 'waiting' : 'post-order'
  return <>
    <BinaryTreeLane title="Tree" root={run.root} roles={roles} note={note} />
    <RecordStateTable label="Serialized subtrees so far" columns={['key', 'count']} rows={rows} activeRow={activeRow} />
    <output aria-label="Duplicates found">{frame.found.length} duplicate root(s) so far</output>
  </>
}
