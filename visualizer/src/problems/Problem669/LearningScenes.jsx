// Scenes for the guided story. Pictures and narration come from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Requirement scenes: fixed inputs where the trimming behaves in a way the scene explains.
const EDGE_CASES = {
  'req-root-removed': { input: { root: [1, 0, 2], low: 2, high: 3 }, lesson: 'The root itself can be cut. The search then continues in its right subtree, and that subtree becomes the new top of the tree.' },
  'req-exact-bound': { input: { root: [2, 1, 3], low: 2, high: 2 }, lesson: 'When the range is a single value, a node equal to that value is kept, and its neighbours on both sides are cut.' },
  'req-everything-excluded': { input: { root: [1, 0, 2], low: 3, high: 4 }, lesson: 'If no node is in range, the whole tree disappears and the answer is an empty tree.' },
}

// Which trace phases each text-driven scene id shows. Unknown ids fall back to a plain sentence.
const PHASES_OF_SCENE = {
  start: ['start'],
  inspect: ['start'],
  cut: ['cut'],
  update: ['cut', 'keep'],
  keep: ['keep'],
  done: ['done'],
}

const PHASE_NOTE = {
  start: 'The range check starts at the root, because the tree order tells us which side can still hold values in range.',
  cut: 'The cut removes this node from the tree and continues the search in the one subtree that can still hold values in range.',
  keep: 'The node stays, so its children are trimmed with the same range before the answer is returned.',
  done: 'Every path has ended, so the trimmed tree is final.',
}

function edgeNarration(edge, run) {
  const shown = run.result.length ? `[${run.result.map(v => (v === null ? 'null' : v)).join(', ')}]` : 'an empty tree'
  return `${edge.lesson} The trimmed result is ${shown}.`
}

// Beats for one scene. Each beat carries the real trace frame it narrates, so the picture matches the code step.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    const edgeRun = buildTrace(edge.input)
    const frame = edgeRun.frames.at(-1)
    return [{ title: scene.title, narration: edgeNarration(edge, edgeRun), run: edgeRun, frame }]
  }
  const phases = PHASES_OF_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (!frames.length) {
      return [{ title: scene.title, narration: 'No node is cut for this input, so this step has nothing to show.' }]
    }
    return frames.map(frame => ({ title: scene.title, narration: `${frame.message} ${PHASE_NOTE[frame.phase]}`, frame }))
  }
  return [{ title: scene.title, narration: `${scene.title}.` }]
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const edge = EDGE_CASES[scene?.id]
  const run = beat?.run ?? sceneRun
  if (edge && run) {
    return <>
      <p>Input: <code>{JSON.stringify(edge.input)}</code></p>
      <p role="status">{edge.lesson}</p>
      <p>Result: <code>[{run.result.map(v => (v === null ? 'null' : v)).join(', ')}]</code></p>
    </>
  }
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const kept = frame.phase === 'done' ? run.result : null
  return <>
    <p>Removed so far: <strong>{frame.removed.length}</strong> of {run.original ? countNodes(run.original) : 0} nodes.</p>
    {frame.current !== null && frame.compare && <p>
      {frame.compare.left.label} <code>{frame.compare.left.value}</code> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <code>{frame.compare.right.value}</code>: {frame.compare.verdict}
    </p>}
    {kept && <p role="status">Trimmed tree: <code>[{kept.map(v => (v === null ? 'null' : v)).join(', ')}]</code></p>}
  </>
}

function countNodes(node) {
  if (!node) return 0
  return 1 + countNodes(node.left) + countNodes(node.right)
}
