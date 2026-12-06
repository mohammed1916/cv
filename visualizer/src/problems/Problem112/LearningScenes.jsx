// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the requirement and edge scenes.
import { buildTrace, code, getRoute } from './algorithm.js'

// Stage layout for the guided tutorial. Scene objects carry their own title and description.
const scene = (id, title, description) => ({ id, title, description })

export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    scene('input-output', 'Input and output', 'What the object contains and what the function returns.'),
    scene('expected-answer', 'Expected answer', 'When the answer is true, and which route proves it.'),
  ] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: [
    scene('req-leaf-only', 'Only leaves finish a route', 'A matching total at an internal node is not enough.'),
    scene('req-negative-values', 'Negative values', 'Why a running total cannot be used to stop early.'),
    scene('edge-empty-tree', 'Empty tree', 'No route exists, so the answer is false.'),
    scene('edge-single-root', 'Single node', 'The root is also a leaf.'),
  ] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: [
    scene('intuition-carry-remaining', 'Carry the remaining target', 'One number travels down the tree.'),
    scene('intuition-stop-at-leaf', 'Keep going past a match', 'Reaching the target early does not end the search.'),
  ] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: [
    scene('chosen-strategy', 'Chosen strategy', 'Depth-first walk with the remaining target, checking at leaves.'),
  ] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: [
    scene('impl-start', 'Start the walk', 'Handle the empty root and begin at the root.'),
    scene('impl-visit', 'Subtract the node', 'Update the remaining target at each node.'),
    scene('impl-leaf', 'Check a leaf', 'A leaf answers whether the leftover is zero.'),
    scene('impl-descend', 'Descend to children', 'Pass the leftover amount to each child.'),
    scene('impl-backtrack', 'Backtrack', 'Return to the parent and try the other child.'),
    scene('impl-finish', 'Return the answer', 'The top-level call reports the result.'),
  ] },
]

// Authored sample inputs. None of them is taken from a problem statement.
const SAMPLES = {
  leafOnly: '{"root":[1,2],"target_sum":1}',
  negative: '{"root":[5,-3],"target_sum":2}',
  empty: '{"root":[],"target_sum":0}',
  single: '{"root":[0],"target_sum":0}',
  carry: '{"root":[4,1,3,2],"target_sum":7}',
}

const sampleRun = key => buildTrace(SAMPLES[key])

// Uses the user's run when it contains the phase; otherwise falls back to an authored sample.
const runWithPhase = (run, phase, key) => (run.frames.some(frame => frame.phase === phase) ? run : sampleRun(key))

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-leaf': frame => frame.phase === 'found' || frame.phase === 'reject',
  'impl-descend': frame => frame.phase === 'descend',
  'impl-backtrack': frame => frame.phase === 'backtrack',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start by checking the root. An empty root returns false; otherwise the walk begins with the full target.',
  'impl-visit': 'Subtract this node value from the remaining target and store the result as left. That is the amount still needed below this node.',
  'impl-leaf': 'A leaf ends the route. The route succeeds only when the leftover amount is exactly zero.',
  'impl-descend': 'A node with children passes the leftover amount down. The left child is tried first, and if that fails the right child is tried.',
  'impl-backtrack': 'Both children of this node have been tried without a match, so the search returns to its parent.',
  'impl-finish': 'The top-level call returns the answer: true when some leaf matched, false when every branch failed.',
}

// Narration for every non-implementation scene.
const SCENE_TEXT = {
  'input-output': 'The input is an object with root, a level-order array of integers and nulls, and target_sum, an integer. The output is true when some root-to-leaf route adds up to target_sum, and false otherwise.',
  'expected-answer': 'The answer is a true or false value. It is true only when one route from the root ends at a leaf whose route total equals the target. When the answer is true, the highlighted route is the proof.',
  'req-leaf-only': 'A route counts only when it ends at a leaf. In this sample the root value already equals the target, but the root has a child, so the route is not finished and the answer is false.',
  'req-negative-values': 'Values can be negative, so a running total above the target can still come back down. In this sample the root is 5, above the target 2, but the leaf -3 brings the route to exactly 2. For that reason no branch is pruned by its sum.',
  'edge-empty-tree': 'An empty tree has no route at all, so the answer is false. The code returns false before any walk begins.',
  'edge-single-root': 'A single node is also a leaf, so its own value is the whole route. Here the value is 0 and the target is 0, so the answer is true.',
  'intuition-carry-remaining': 'Each step subtracts the node value from the remaining target, so one number travels down the tree. The picture shows the route total at each visited node.',
  'intuition-stop-at-leaf': 'Reaching the target at an internal node does not finish the search. The route has to continue to a leaf, because only a leaf completes a root-to-leaf path.',
  'chosen-strategy': 'Walk down from the root with the remaining target and check only at leaves. Each node is entered once, so the walk takes O(n) time, and the recursion depth is the tree height, O(h) space. Pruning on the sum is not safe with negative values.',
}

// Code lines for the pseudocode in algorithm.js. The trace's own activeLine numbers do not match this listing,
// so the line is chosen here from the frame phase.
export function lineFor(frame, run) {
  const empty = run.nodes.length === 0
  switch (frame.phase) {
    case 'init':
    case 'done': return empty ? 2 : 3
    case 'visit': return 6
    case 'found':
    case 'reject': return 7
    case 'descend':
    case 'backtrack': return 8
    default: return 3
  }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Draws the tree with the same layout the solver computed. Highlights the active node, its route, and the nodes already visited.
function TreeView({ run, active = null, route = new Set(), solution = new Set(), frameIndex = null, label }) {
  if (!run.nodes.length) return <p role="img" aria-label={label}><em>The tree is empty.</em></p>
  return <svg width={run.width} height={run.height} viewBox={`0 0 ${run.width} ${run.height}`} role="img" aria-label={label} style={{ maxWidth: '100%', height: 'auto' }}>
    {run.nodes.filter(node => node.parent !== null).map(node => {
      const parent = run.nodes[node.parent]
      return <line key={`e${node.id}`} x1={parent.x} y1={parent.y} x2={node.x} y2={node.y}
        stroke={route.has(node.id) ? 'var(--primary)' : 'var(--border)'} strokeWidth={route.has(node.id) ? 3 : 1.5} />
    })}
    {run.nodes.map(node => {
      const leaf = node.left === null && node.right === null
      const seen = frameIndex !== null && node.visitAt <= frameIndex
      const isActive = node.id === active
      const fill = solution.has(node.id) ? '#10b981' : route.has(node.id) ? 'var(--primary)' : 'var(--surface)'
      const textFill = solution.has(node.id) || route.has(node.id) ? '#fff' : 'var(--text)'
      return <g key={node.id} transform={`translate(${node.x} ${node.y})`} opacity={seen || frameIndex === null || route.has(node.id) ? 1 : 0.45}>
        <title>{`Node ${node.id}: ${node.value}${leaf ? ', leaf' : ''}`}</title>
        <circle r="20" fill={fill} stroke={isActive ? 'var(--text)' : 'var(--border)'} strokeWidth={isActive ? 3 : 1} />
        <text textAnchor="middle" dy="5" fill={textFill} fontFamily="monospace">{node.value}</text>
        {isActive && <text textAnchor="middle" y="-28" fontSize="11" fill="var(--text)">current</text>}
        {leaf && <text textAnchor="middle" y="36" fontSize="11" fill="var(--text)">leaf</text>}
      </g>
    })}
  </svg>
}

// The pseudocode with the line for this frame highlighted.
function CodeLines({ active }) {
  return <ol aria-label="Pseudocode" style={{ fontFamily: 'monospace', listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {code.map(({ line, text }) => <li key={line} data-active={line === active ? 'true' : undefined}
      style={{ padding: '1px 6px', background: line === active ? 'var(--primary)' : 'transparent', color: line === active ? 'var(--on-primary, #fff)' : 'var(--text)', borderRadius: 4, whiteSpace: 'pre' }}>
      {text}
    </li>)}
  </ol>
}

// Route total written out from the nodes on the route.
function RouteSum({ run, nodeId }) {
  const route = nodeId === null || nodeId === undefined ? [] : getRoute(run.nodes, nodeId)
  if (!route.length) return <p>No route is active yet.</p>
  const total = route.reduce((sum, node) => sum + node.value, 0)
  return <p>Route {route.map(node => (node.value < 0 ? `(${node.value})` : node.value)).join(' + ')} = <output>{total}</output></p>
}

// Shows one frame: its message, the tree with the route and visited nodes, the code line, and the route total.
function FrameView({ run, frame }) {
  const active = frame.nodeId ?? frame.fromId ?? null
  const route = new Set(active === null ? [] : getRoute(run.nodes, active).map(node => node.id))
  return <section aria-label="Current step">
    <p role="status">{frame.message}</p>
    <TreeView run={run} active={active} route={route} frameIndex={frame.index} label={`Tree with ${run.nodes.length} nodes at this step`} />
    <RouteSum run={run} nodeId={active} />
    <CodeLines active={lineFor(frame, run)} />
  </section>
}

// Used by the requirement and edge scenes: the text, the authored tree, and the frames that matter for the point.
function SampleScene({ id, sampleKey, phases }) {
  const sample = sampleRun(sampleKey)
  const solutionFrame = sample.frames.at(-1)
  const solution = new Set(sample.result && solutionFrame.nodeId !== null ? getRoute(sample.nodes, solutionFrame.nodeId).map(node => node.id) : [])
  const steps = sample.frames.filter(frame => phases.includes(frame.phase))
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeView run={sample} solution={solution} label={`Authored sample tree for ${id}`} />
    <ol>{steps.map((frame, k) => <li key={k}>{frame.message}</li>)}</ol>
    <p>Result for this sample: <output>{String(sample.result)}</output></p>
  </>
}

export default function LearningScenes({ scene: current, run, beat }) {
  const id = current.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    const frame = beat?.frame
    if (frame) return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameView run={run} frame={frame} />
    </>
    return <ol>{frames.map((item, index) => <li key={index}><FrameView run={run} frame={item} /></li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeView run={run} label="Tree for the current input" />
    <p>Target: <output>{run.target}</output></p>
  </>

  if (id === 'expected-answer') {
    const finalFrame = run.frames.at(-1)
    const solution = new Set(run.result && finalFrame.nodeId !== null ? getRoute(run.nodes, finalFrame.nodeId).map(node => node.id) : [])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <TreeView run={run} solution={solution} label="Tree with the answer route" />
      <p>Result for the current input: <output>{String(run.result)}</output></p>
    </>
  }

  if (id === 'req-leaf-only') return <SampleScene id={id} sampleKey="leafOnly" phases={['descend', 'reject', 'backtrack', 'done']} />
  if (id === 'req-negative-values') return <SampleScene id={id} sampleKey="negative" phases={['visit', 'descend', 'found', 'done']} />
  if (id === 'edge-empty-tree') return <SampleScene id={id} sampleKey="empty" phases={['init', 'done']} />
  if (id === 'edge-single-root') return <SampleScene id={id} sampleKey="single" phases={['visit', 'found', 'done']} />

  if (id === 'intuition-carry-remaining') {
    const source = runWithPhase(run, 'visit', 'carry')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ol>{source.frames.filter(frame => frame.phase === 'visit').map((frame, k) => <li key={k}>{frame.message}</li>)}</ol>
    </>
  }

  if (id === 'intuition-stop-at-leaf') return <SampleScene id={id} sampleKey="leafOnly" phases={['descend', 'done']} />

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CodeLines active={null} />
  </>

  return <p>{SCENE_TEXT[id] ?? current.title}</p>
}
