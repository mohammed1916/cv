// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { computeLayout } from '../../components/treeUtils'
import { buildTrace, parseInput } from './algorithm'

const CANVAS_W = 360
const LEVEL_H = 60
const NODE_R = 16

const SCENE_TEXT = {
  'input-output': 'The input is a heap-slot array: slot i has its children at slots 2i+1 and 2i+2, and null marks an absent node. The output is the list of every path from the root down to a leaf, with the values joined by arrows.',
  'expected-answer': 'A path is complete only at a node with no children. The answer lists those completed paths in the order the search reaches their leaves, left branches before right branches.',
  'impl-start': 'Start with an empty list of finished paths and an empty current path. The search begins at the root.',
  'impl-visit': 'Entering a node appends its value to the current path. The current path always holds exactly the values from the root down to the node being visited.',
  'impl-leaf': 'At a node with no children the current path is complete, so its joined text is added to the finished paths.',
  'impl-branch': 'A node with children is not a leaf. The search goes into each existing child in turn, left first, while the node stays on the current path. Missing children are skipped.',
  'impl-backtrack': 'When every branch under a node is done, the node is removed from the current path. The path is then correct again for the sibling branch the caller explores next.',
  'impl-done': 'The top-level call has returned. Every root-to-leaf path has been added, so the finished list is the answer.',
  'intuition-shared-path': 'One shared path list is enough. Pushing on entry and popping on exit means no branch needs its own copy of the prefix, which keeps the extra work small.',
  'edge-single-node': 'A tree with only the root is a leaf by itself. The search adds that one value as the only path, and there is no branch to explore.',
  'chosen-strategy': 'The depth-first search with one shared path visits each node once and builds each path string once per leaf. Its extra memory is the recursion depth plus the output.',
}

const PHASE_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-leaf': frame => frame.phase === 'leaf',
  'impl-branch': frame => frame.phase === 'branch' || frame.phase === 'no-left' || frame.phase === 'no-right',
  'impl-backtrack': frame => frame.phase === 'backtrack',
  'impl-done': frame => frame.phase === 'done',
}

const MAX_SHOWN = 8

const nodeStyle = (active, onPath) => ({
  width: NODE_R * 2,
  height: NODE_R * 2,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'monospace',
  fontSize: 12,
  border: '1px solid var(--border)',
  background: active ? 'var(--primary)' : onPath ? 'var(--surface-alt, #f5d0dc)' : 'var(--surface)',
  color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
  fontWeight: active || onPath ? 700 : 400,
})

// Draws the tree at its heap-slot positions with the active node and the current path highlighted.
function TreeState({ run, frame }) {
  const root = run.tree.root
  if (!root) return <p><em>The tree is empty, so there are no nodes to visit.</em></p>
  const positions = computeLayout(root, CANVAS_W, LEVEL_H)
  const deepest = Math.max(0, ...[...positions.values()].map(pos => pos.y))
  const height = deepest + NODE_R + 16
  const nodes = []
  const edges = []
  const walk = node => {
    if (!node) return
    nodes.push(node)
    for (const child of [node.left, node.right]) {
      if (child) {
        edges.push({ from: node.id, to: child.id })
        walk(child)
      }
    }
  }
  walk(root)
  const onPath = new Set(frame?.onPath ?? [])
  return <div aria-label="Tree state" style={{ position: 'relative', width: CANVAS_W, height, margin: '8px 0' }}>
    <svg width={CANVAS_W} height={height} style={{ position: 'absolute', top: 0, left: 0 }}>
      {edges.map(({ from, to }) => {
        const a = positions.get(from)
        const b = positions.get(to)
        if (!a || !b) return null
        const hot = onPath.has(from) && onPath.has(to)
        return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
          stroke={hot ? 'var(--primary)' : 'var(--border)'} strokeWidth={hot ? 2.5 : 1.25} />
      })}
    </svg>
    {nodes.map(node => {
      const pos = positions.get(node.id)
      if (!pos) return null
      return <div key={node.id} style={{ position: 'absolute', left: pos.x - NODE_R, top: pos.y - NODE_R, ...nodeStyle(frame?.activeId === node.id, onPath.has(node.id)) }}>
        {node.val}
      </div>
    })}
  </div>
}

function PathLists({ frame, total }) {
  const current = frame?.pathStack ?? []
  const completed = frame?.completed ?? []
  return <>
    <p>Current path: <output>{current.length ? `[${current.join(', ')}]` : '[]'}</output></p>
    <p>Finished paths ({completed.length} of {total}): {completed.length
      ? completed.map((text, index) => <code key={index} style={{ marginRight: 8 }}>"{text}"</code>)
      : <em>none yet</em>}</p>
  </>
}

// One mini picture per matching frame, so the code line and its visual effect appear together.
function FrameList({ run, filter, emptyText }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p><em>{emptyText}</em></p>
  const shown = frames.slice(0, MAX_SHOWN)
  return <>
    <ol>{shown.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <TreeState run={run} frame={frame} />
      <PathLists frame={frame} total={run.result.length} />
    </li>)}</ol>
    {frames.length > shown.length && <p><small>Showing the first {shown.length} of {frames.length} steps for this input.</small></p>}
  </>
}

function FinalOutcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <TreeState run={run} frame={last} />
    <PathLists frame={last} total={run.result.length} />
  </>
}

// Authored single-node input for the edge scene. It is not copied from any statement.
const EDGE_INPUT = '[7]'

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = PHASE_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (PHASE_FILTERS[id]) {
    return <FrameList run={run} filter={PHASE_FILTERS[id]} emptyText="This step does not run for the current input." />
  }

  if (id === 'input-output' || id === 'expected-answer' || id === 'chosen-strategy') return <>
    <p>{text}</p>
    <FinalOutcome run={run} />
  </>

  if (id === 'intuition-shared-path') return <>
    <p>{text}</p>
    <FrameList run={run} filter={frame => frame.phase === 'visit' || frame.phase === 'backtrack'} emptyText="No path changes for the current input." />
  </>

  if (id === 'edge-single-node') {
    const sample = buildTrace(parseInput(EDGE_INPUT))
    return <>
      <p>{text}</p>
      <FinalOutcome run={sample} />
    </>
  }

  return <p>{text}</p>
}
