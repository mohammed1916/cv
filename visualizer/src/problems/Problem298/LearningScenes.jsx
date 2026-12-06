// Scenes for the guided story. Every picture is drawn from the same trace frames the walkthrough uses.
import { fromLevelOrder } from '../../components/shared/binaryTree.js'
import BinaryTreeView from '../../components/shared/BinaryTreeView'
import { buildTrace, parseInput } from './algorithm.js'

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a binary tree in level order, with null for a missing child. The output is the number of nodes in the longest downward path whose values rise by exactly one at every step. An empty tree gives 0.',
  'expected-answer': 'The answer is the best run length found over all nodes. A run is a path from a parent down to a descendant, where each step adds exactly one to the value. The final picture shows the run length written under every node.',
  'req-consecutive': 'A step is good only when the child value is exactly the parent value plus one. A child that is equal, smaller, or larger by any other amount breaks the chain. Only downward edges count, so a path cannot turn back up toward the parent.',
  'req-run-length': 'A single node is already a run of length 1. Each good edge adds one to the run carried down from the parent. A broken edge starts a new run at 1 for that child, because the chain is measured from that child onward.',
  'edge-single-node': 'A tree with one node has one run of length 1, and nothing else is compared. This checks that the walk handles a root with no children.',
  'edge-broken-chain': 'In this small tree the left child is one more than the root, so that run grows. The right child is not one more, so its run restarts at 1. The best answer is the longer of the two runs.',
  'intuition-carry-run': 'Carry the current run length down the tree as the walk goes. Each node only needs its parent run and its own value, so the walk never has to look back up the tree.',
  'intuition-restart': 'A broken edge does not end the whole search. It only starts a new run for that subtree, and the best value is kept separately so no longer run is lost.',
  'alt-check-every-path': 'Start a fresh count from every node and walk down its subtree. This finds the same answer, but nodes near the top are counted many times, so the work can grow past O(n).',
  'chosen-strategy': 'One depth-first walk carries the run length down each branch and keeps the best value. Each node is visited once, so the time is O(n), and the space is O(h) for the recursion, where h is the height.',
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-extend': frame => frame.phase === 'extend',
  'impl-restart': frame => frame.phase === 'restart',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with best at 0 and the walk at the root with a run of 1.',
  'impl-visit': 'Record the run length at this node. If it is longer than best, it becomes the new best.',
  'impl-extend': 'The child is exactly one more than its parent, so the recursive call passes length + 1.',
  'impl-restart': 'The child is not one more than its parent, so the recursive call passes length 1.',
  'impl-done': 'Every node has been visited, so best holds the longest run.',
}

// A tree picture for one frame: each visited node shows its run length, the current node is highlighted,
// and the child that was just compared is marked as extended or restarted.
function TreeFrame({ run, frame }) {
  const root = fromLevelOrder(run.input)
  const states = {}
  const labels = {}
  for (const [path, length] of Object.entries(frame.runs || {})) {
    states[path] = 'done'
    labels[path] = `run ${length}`
  }
  if (frame.current !== null && frame.current !== undefined) {
    states[frame.current] = frame.phase === 'extend' ? 'extend' : frame.phase === 'restart' ? 'restart' : 'current'
  }
  return <div className="p298-tree">
    <BinaryTreeView root={root} states={states} labels={labels} label="Tree with run lengths" />
    <p className="p298-status">Best so far: <strong>{frame.best}</strong></p>
    {frame.compare && <p className="p298-status">
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
  </div>
}

// The first frame of a phase in this run, or the first frame of a sample run when this run never reaches it.
const SAMPLE_INPUTS = {
  extend: '[1,2,null,3]',
  restart: '[1,3,null,2]',
  visit: '[7]',
}

function firstFrame(run, phase) {
  const own = run?.frames.find(frame => frame.phase === phase)
  if (own) return { run, frame: own }
  const sample = buildTrace(parseInput(SAMPLE_INPUTS[phase] || '[1]'))
  return { run: sample, frame: sample.frames.find(frame => frame.phase === phase) }
}

function Outcome({ run }) {
  const root = fromLevelOrder(run.input)
  const final = run.frames[run.frames.length - 1]
  return <>
    <BinaryTreeView root={root} states={{}} labels={{}} label="Input tree" />
    <p>Result for the current input: <output>{run.result}</output> node{run.result === 1 ? '' : 's'}.</p>
    {final && <p className="p298-status">{final.why}</p>}
  </>
}

function EdgeExample({ run, phase }) {
  const shown = firstFrame(run, phase)
  if (!shown.frame) return null
  return <section aria-label="Example edge">
    <TreeFrame run={shown.run} frame={shown.frame} />
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const filter = IMPLEMENTATION_FILTERS[id]

  if (filter) {
    if (!run) return <p>This step is shown once a tree is loaded.</p>
    const frames = run.frames.filter(filter)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <TreeFrame run={run} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <Outcome run={run} />}
  </>

  if (id === 'req-consecutive') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample run={run} phase="extend" />
    <EdgeExample run={run} phase="restart" />
  </>

  if (id === 'req-run-length') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample run={run} phase="restart" />
  </>

  if (id === 'edge-single-node') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample run={null} phase="visit" />
  </>

  if (id === 'edge-broken-chain') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample run={run} phase="restart" />
  </>

  if (SCENE_TEXT[id]) return <p>{SCENE_TEXT[id]}</p>

  return null
}

// Narration for each beat. Implementation scenes give one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
