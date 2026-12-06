// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The tree is laid out by in-order rank, so the sorted order reads left to right and the walk moves along it.

const NODE_R = 18
const X_STEP = 44
const Y_STEP = 58
const PAD = 24

// Scene id -> the trace phase whose frames it narrates. Matches the phases in algorithm.js.
export const SCENE_PHASES = {
  'bst-start': 'init',
  'bst-go-left': 'descend',
  'bst-visit': 'visit',
  'bst-found': 'found',
  'bst-go-right': 'right',
  'bst-done': 'done',
}

const SCENE_TEXT = {
  'bst-start': 'The walk starts at the root with count 0. Nothing has been counted yet, and the target is the k-th smallest value.',
  'bst-go-left': 'The walk always finishes the left subtree before it counts a node. Left values are smaller, so they must be counted first. An empty child returns at once.',
  'bst-visit': 'When the left side is finished, the current node is the next smallest value. Its visit adds one to the count.',
  'bst-found': 'The count has reached k, so the current node is the k-th smallest. Its right subtree holds only larger values, so the walk stops here.',
  'bst-go-right': 'The count is still below k, so the answer lies further right. The walk moves into the right subtree.',
  'bst-done': 'The walk has finished and the recorded answer is returned.',
}

// The tree drawn at its in-order positions, with the active node, visited nodes and answer marked.
function TreeDiagram({ run, step }) {
  const nodes = run.tree.nodes
  const byId = new Map(nodes.map(node => [node.id, node]))
  const maxX = Math.max(0, ...nodes.map(node => node.x))
  const maxY = Math.max(0, ...nodes.map(node => node.y))
  const width = PAD * 2 + maxX * X_STEP
  const height = PAD * 2 + maxY * Y_STEP
  const pos = node => ({ x: PAD + node.x * X_STEP, y: PAD + node.y * Y_STEP })
  const order = new Map((step.visited ?? []).map((id, index) => [id, index + 1]))
  const edges = nodes.flatMap(node => [node.left, node.right]
    .filter(childId => childId !== null && childId !== undefined)
    .map(childId => ({ from: node, to: byId.get(childId) })))

  return <div aria-label="Binary search tree" style={{ position: 'relative', width, height, maxWidth: '100%', margin: '8px 0' }}>
    <svg width={width} height={height} aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
      {edges.map(({ from, to }) => {
        const a = pos(from)
        const b = pos(to)
        return <line key={`${from.id}-${to.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border, #94a3b8)" strokeWidth={1.5} />
      })}
    </svg>
    {nodes.map(node => {
      const p = pos(node)
      const isActive = step.activeId === node.id
      const isAnswer = step.answer === node.id
      const visitIndex = order.get(node.id)
      const background = isAnswer ? '#86efac' : isActive ? '#fbbf24' : visitIndex ? '#e0f2fe' : 'var(--surface, #fff)'
      return <span key={node.id} aria-label={`node ${node.val}${visitIndex ? `, visit ${visitIndex}` : ''}`} style={{
        position: 'absolute', left: p.x - NODE_R, top: p.y - NODE_R, width: NODE_R * 2, height: NODE_R * 2,
        display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
        borderRadius: '50%', border: `2px solid ${isActive ? '#b45309' : 'var(--border, #cbd5e1)'}`,
        background, color: '#0f172a', fontSize: 12, fontWeight: 700,
        transform: isActive ? 'scale(1.15)' : undefined,
      }}>
        {node.val}
        {visitIndex && <span style={{ position: 'absolute', top: -8, right: -8, minWidth: 16, height: 16, borderRadius: 8, background: '#1e40af', color: '#fff', fontSize: 10, lineHeight: '16px', textAlign: 'center' }}>{visitIndex}</span>}
      </span>
    })}
  </div>
}

// The counter next to the tree: the count is compared with k, which is the question the walk asks at each visit.
function CountCompare({ step }) {
  const compare = step.compare
  return <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 13, margin: '6px 0' }}>
    <span>k <strong>{step.k}</strong></span>
    <span>count <strong>{step.count}</strong></span>
    <span>answer <strong>{step.answer === null || step.answer === undefined ? '—' : step.answer}</strong></span>
    {compare && <output>{compare.left.value} {compare.op} {compare.right.value}: {compare.verdict}</output>}
  </div>
}

function VisitedOrder({ run, step }) {
  const byId = new Map(run.tree.nodes.map(node => [node.id, node]))
  const visited = step.visited ?? []
  if (!visited.length) return <small>No node has been counted yet.</small>
  return <div aria-label="Values visited in order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {visited.map((id, index) => <span key={id} style={{
      padding: '2px 8px', borderRadius: 4, fontSize: 12, fontFamily: 'monospace',
      background: index + 1 === step.k ? '#86efac' : '#f3f4f6', color: '#0f172a', fontWeight: index + 1 === step.k ? 700 : 400,
    }}>{index + 1}: {byId.get(id).val}</span>)}
  </div>
}

// Shows the frame that matches this scene. Each frame carries its own message and reason from the trace.
function FrameList({ run, scene }) {
  const phase = SCENE_PHASES[scene.id]
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p><em>This step does not run for the current input.</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <TreeDiagram run={run} step={frame} />
    <CountCompare step={frame} />
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = SCENE_PHASES[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  if (SCENE_PHASES[id]) {
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameList run={run} scene={scene} />
    </>
  }

  if (id === 'bst-order') {
    return <>
      <p>In-order traversal visits the values in ascending order. The layout below places each value at its sorted rank, so the walk runs from left to right.</p>
      <TreeDiagram run={run} step={{ visited: [], activeId: null, answer: null, k: run.input.k, count: 0 }} />
      <p>Target: k = {run.input.k}.</p>
    </>
  }

  if (id === 'bst-visited') {
    const last = run.frames[run.frames.length - 1]
    return <>
      <p>The visit order is the sorted order. The k-th visited node is the answer.</p>
      <VisitedOrder run={run} step={last} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
