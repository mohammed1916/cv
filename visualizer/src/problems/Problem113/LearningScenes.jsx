// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const NODE_R = 18
const SAMPLE_INPUT = '{"root":[4,2,7,1,3,null,9],"target_sum":7}'

// Each edge example is a separate authored tree, so an edge scene can show it without the user's run.
export const edgeExamples = [
  { sceneId: 'edge-empty-tree', label: 'Empty tree', input: '{"root":[],"target_sum":0}' },
  { sceneId: 'edge-single-node', label: 'One node that equals the target', input: '{"root":[5],"target_sum":5}' },
  { sceneId: 'edge-no-match', label: 'Leaves that miss the target', input: '{"root":[1,2,3],"target_sum":5}' },
  { sceneId: 'edge-left-chain', label: 'Only left children', input: '{"root":[1,2,null,3],"target_sum":6}' },
  { sceneId: 'edge-negative', label: 'Negative values', input: '{"root":[-2,null,-3],"target_sum":-5}' },
]

// Implementation scenes show the trace frames that match one kind of decision.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-leaf': frame => ['leaf', 'match', 'no-match'].includes(frame.phase),
  'impl-branch': frame => ['branch', 'no-left', 'no-right', 'null'].includes(frame.phase),
  'impl-backtrack': frame => frame.phase === 'backtrack',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty result and an empty working path.',
  'impl-visit': 'Add the current node to the working path and add its value to the running sum.',
  'impl-leaf': 'A leaf finishes its route. Compare the route sum with the target, then save or reject it.',
  'impl-branch': 'An internal node passes the remaining target to each child that exists. A missing child is skipped.',
  'impl-backtrack': 'This node is finished, so remove its value from the working path before returning.',
  'impl-done': 'The search has returned from the root, so the saved routes are the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with a level-order array root and an integer target_sum. The output lists every route from the root down to a leaf whose node values add up to the target. Each route is a list read from top to bottom.',
  'expected-answer': 'The answer is the list of saved routes, in the order the search finds them. A route counts only when it ends at a leaf and its sum equals the target. If no route matches, the answer is an empty list.',
  'intuition-running-sum': 'The search walks down one route at a time. At each node it adds the value to a running sum and keeps the route so far in brackets. The sum is always the total of that route.',
  'intuition-leaf-check': 'Only a leaf can finish a route. An internal node passes the remaining target to its children, so the sum is checked once the search reaches a leaf.',
  'alt-copy-path': 'The working path is one shared list that changes as the search moves. When a route is saved, the search stores a copy of it. Later backtracking removes values from the shared list, and the saved copy stays the same.',
  'edge-empty-tree': 'An empty tree has no nodes, so the search returns straight away and the answer is an empty list.',
  'edge-single-node': 'A single node is also a leaf. Its own value is the whole route, so it is saved only when that value equals the target.',
  'edge-no-match': 'Two leaves exist here, but neither route sums to the target. Nothing is saved, and the answer is an empty list.',
  'edge-left-chain': 'Some nodes have only a left child. The search skips the missing right side at each of them and still reaches the leaf at the bottom.',
  'edge-negative': 'Negative values reduce the running sum, so a route can match even after a value makes the sum smaller. The same check works for every sign.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Finds the first frame matching test in the run. If the run never reaches it, uses the sample run instead.
function pickFrames(run, test) {
  if (run.frames.some(test)) return run.frames
  return buildTrace(parseInput(SAMPLE_INPUT)).frames
}

// Draws the tree from the frame's own layout. Nodes on the working path are coloured, and the active node is filled.
function TreeView({ frame }) {
  const pos = frame.positions
  if (!pos || pos.size === 0) return <p><em>The tree is empty.</em></p>
  const xs = [...pos.values()].map(p => p.x)
  const ys = [...pos.values()].map(p => p.y)
  const width = Math.max(...xs) + NODE_R + 24
  const height = Math.max(...ys) + NODE_R + 24
  const onPath = frame.onPathNode ?? new Set()
  return <svg role="img" aria-label="Binary tree with the current route" viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%', height: 'auto', margin: '8px 0' }}>
    {frame.edges.map(edge => {
      const a = pos.get(edge.fromId)
      const b = pos.get(edge.toId)
      const onRoute = onPath.has(edge.fromId) && onPath.has(edge.toId)
      return <line key={`${edge.fromId}-${edge.toId}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
        stroke={onRoute ? 'var(--accent, #f59e0b)' : 'var(--border)'} strokeWidth={onRoute ? 3 : 1.5} />
    })}
    {frame.allNodes.map(node => {
      const p = pos.get(node.id)
      const active = node.id === frame.activeId
      const on = onPath.has(node.id)
      return <g key={node.id}>
        <circle cx={p.x} cy={p.y} r={NODE_R} stroke="var(--border)"
          fill={active ? 'var(--primary)' : on ? 'var(--accent, #f59e0b)' : 'var(--surface)'} />
        <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fontFamily="monospace" fontSize="12"
          fill={active || on ? 'var(--on-primary, #fff)' : 'var(--text)'}>{node.val}</text>
      </g>
    })}
  </svg>
}

// The working path and the running sum, shown next to the target.
function RouteState({ frame }) {
  return <p>
    Working path: {frame.pathStack.length ? <output>[{frame.pathStack.join(', ')}]</output> : <em>empty</em>}
    {' '}· running sum <output>{frame.currentSum}</output> · target <output>{frame.targetSum}</output>
  </p>
}

function SavedRoutes({ routes }) {
  if (!routes.length) return <p>Saved so far: none.</p>
  return <p>Saved so far: {routes.map((route, i) => <output key={i}>[{route.join(', ')}]{' '}</output>)}</p>
}

// Shows one frame's picture: the tree, the route with its sum, and the saved routes.
function FrameView({ frame }) {
  return <>
    <TreeView frame={frame} />
    <RouteState frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} <output>{frame.compare.left.value}</output> {frame.compare.op} {frame.compare.right.label} <output>{frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
    <SavedRoutes routes={frame.completedPaths} />
  </>
}

function FrameList({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <FrameView frame={frame} />
  </li>)}</ol>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  const frame = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <TreeView frame={sample.frames[0]} />
    <p>Result for this example: <output>{sample.result.length ? JSON.stringify(sample.result) : 'empty list'}</output></p>
    <p>{frame.why}</p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <FrameList run={run} filter={IMPLEMENTATION_FILTERS[id]} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeView frame={run.frames[0]} />
    <p>Target sum: <output>{run.input.target_sum}</output></p>
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeView frame={run.frames.at(-1)} />
    <p>Answer: <output>{run.result.length ? JSON.stringify(run.result) : 'empty list'}</output></p>
  </>

  if (id === 'intuition-running-sum') {
    const frames = pickFrames(run, f => f.phase === 'visit' && f.pathStack.length > 1)
    const frame = frames.find(f => f.phase === 'visit' && f.pathStack.length > 1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <TreeView frame={frame} />
      <RouteState frame={frame} />
    </>
  }

  if (id === 'intuition-leaf-check') {
    const frames = pickFrames(run, f => f.phase === 'leaf')
    const frame = frames.find(f => f.phase === 'leaf')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameView frame={frame} />
    </>
  }

  if (id === 'alt-copy-path') {
    const frames = pickFrames(run, f => f.phase === 'match')
    const at = frames.findIndex(f => f.phase === 'match')
    const saved = frames[at]
    const later = frames.slice(at + 1).find(f => f.phase === 'backtrack') ?? frames[at]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>At the save:</p>
      <FrameView frame={saved} />
      <p>Later, after backtracking, the working path is smaller but the saved copy is unchanged:</p>
      <FrameView frame={later} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
