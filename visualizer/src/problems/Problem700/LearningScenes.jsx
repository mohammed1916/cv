// Guided-story scenes for Problem 700 (search in a binary search tree).
// Every pictured beat is a real frame from buildTrace, so the highlighted node, the path taken
// and the ruled-out branches match the solver step for step.
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace } from './algorithm.js'

// Concept scenes that explain the idea before any frame is shown.
const TEXT = {
  problem: 'We are handed a binary search tree and one target number. The job is to locate the node carrying that number and hand back the whole branch hanging from it, or report that the number is nowhere in the tree.',
  'input-output': 'Input: the tree written level by level (null marks a missing child) and the target. Output: the matching subtree written level by level, or null when the target is absent.',
  requirements: 'Values in a search tree are ordered: everything in a node\'s left branch is smaller than the node, everything in its right branch is larger. The answer is the matching node together with all of its descendants.',
  intuition: 'Reason first: one comparison with a node tells us which side could still contain the target. The other side is entirely too small or entirely too large, so it can be skipped without looking inside. Repeating this walks a single downward path.',
  alternatives: 'A full traversal that visits every node would also find the target, but it ignores the ordering and costs time proportional to the whole tree. Following the ordering costs only the height of the tree.',
  'chosen-strategy': 'Keep one pointer. Compare the target with the pointed-to value: equal means stop, smaller means step left, larger means step right. An empty pointer means the target is absent.',
}

// Authored edge inputs (independently written). Each expected answer is checked against the solver.
const EDGE_CASES = {
  absent: { input: { root: [20, 10, 30, 5, 15], val: 12 }, answer: null, note: 'The target 12 would sit between 10 and 15, but that spot is empty, so the walk falls off the tree.' },
  whole: { input: { root: [20, 10, 30, 5, 15], val: 20 }, answer: [20, 10, 30, 5, 15], note: 'The root itself matches, so the very first comparison ends the search and the whole tree is the answer.' },
  leaf: { input: { root: [20, 10, 30, 5, 15], val: 15 }, answer: [15], note: 'The target lives in a leaf, so the returned subtree is that single node.' },
}

function edgeKey(id) {
  if (!id.startsWith('edge')) return null
  if (/absent|missing|not-?found|null/.test(id)) return 'absent'
  if (/whole|root|entire/.test(id)) return 'whole'
  if (/leaf/.test(id)) return 'leaf'
  return null
}

function phasesFor(id) {
  if (/^(start|setup|init)|root-start|begin/.test(id)) return ['start']
  if (/done|result|return|answer|finish/.test(id)) return ['done']
  if (/inspect|visit|update|compare|walk|move|step|implementation|selection|path|loop/.test(id)) return ['visit']
  return null
}

function findNode(root, id) {
  const stack = [root]
  while (stack.length) {
    const n = stack.pop()
    if (!n) continue
    if (n.id === id) return n
    stack.push(n.left, n.right)
  }
  return null
}

function subtreeIds(node, out = []) {
  if (!node) return out
  out.push(node.id)
  subtreeIds(node.left, out)
  subtreeIds(node.right, out)
  return out
}

// Ids of every branch the walk has ruled out up to and including this frame's decision.
function ruledOut(tree, frame) {
  const path = frame?.path ?? []
  const out = []
  path.forEach((id, i) => {
    const node = findNode(tree, id)
    if (!node) return
    const nextId = path[i + 1]
    if (nextId !== undefined) out.push(...subtreeIds(node.left?.id === nextId ? node.right : node.left))
    else if (frame.direction === 'left') out.push(...subtreeIds(node.right))
    else if (frame.direction === 'right') out.push(...subtreeIds(node.left))
  })
  return out
}

function narrate(frame, tree) {
  if (frame.phase === 'start') return `${frame.why} Nothing has been ruled out yet.`
  if (frame.phase === 'visit') {
    const skipped = frame.direction === 'left' ? findNode(tree, frame.node)?.right : frame.direction === 'right' ? findNode(tree, frame.node)?.left : null
    const size = subtreeIds(skipped).length
    const extra = frame.direction === 'match' ? '' : size ? ` That skips ${size} node${size === 1 ? '' : 's'} without visiting them.` : ' The skipped side was already empty.'
    return `${frame.why}${extra}`
  }
  const steps = (frame.path ?? []).length
  return `${frame.why} The walk used ${steps} comparison${steps === 1 ? '' : 's'} in total.${frame.result ? ` Answer: [${frame.result.join(', ')}].` : ' Answer: null.'}`
}

function walkBeats(frames, title, tree) {
  return frames.map(frame => ({ title, narration: narrate(frame, tree), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const id = String(scene.id ?? scene)
  const title = scene.title ?? id
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  const edge = edgeKey(id)
  if (edge) {
    const { input, answer, note } = EDGE_CASES[edge]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return [{ title, narration: note, frame: null, run: trace }, ...walkBeats(trace.frames, title, trace.tree).map(beat => ({ ...beat, run: trace }))]
  }
  if (!run || !Array.isArray(run.frames)) return []
  const phases = phasesFor(id)
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  return walkBeats(frames, title, run.tree)
}

export default function LearningScenes({ beat, run }) {
  const source = beat?.run ?? run
  if (!source) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  const roles = {}
  const tags = {}
  if (frame) {
    for (const id of ruledOut(source.tree, frame)) roles[id] = 'pruned'
    for (const id of frame.path ?? []) roles[id] = 'visited'
    if (frame.node !== null && frame.node !== undefined) {
      roles[frame.node] = frame.found !== null || frame.direction === 'match' ? 'match' : 'active'
      if (frame.direction && frame.direction !== 'match') tags[frame.node] = `go ${frame.direction}`
      if (frame.direction === 'match' || frame.found !== null) tags[frame.node] = 'match'
    }
    if (frame.found !== null && frame.found !== undefined) for (const id of subtreeIds(findNode(source.tree, frame.found))) if (id !== frame.found) roles[id] = 'match'
  }
  const note = !frame ? `target ${source.input.val}` : frame.phase === 'done' ? (frame.result ? `answer: subtree [${frame.result.join(', ')}]` : 'answer: null') : `target ${frame.val}`
  return <>
    {beat?.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <BinaryTreeLane title="Binary search tree" root={source.tree} roles={roles} tags={tags} note={note} />
    {frame?.compare && <p role="status">
      {frame.compare.left.label} <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <strong>{frame.compare.right.value}</strong>: {frame.compare.verdict}
    </p>}
    {frame && <p>Path so far: {(frame.path ?? []).length ? frame.path.map(id => findNode(source.tree, id)?.value).join(' → ') : 'not started'}</p>}
    {beat?.narration && <p>{beat.narration}</p>}
  </>
}
