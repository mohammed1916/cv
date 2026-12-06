// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { routeTo } from './algorithm.js'

// Each scene shows the trace frames whose phase matches. A scene with no matching frame returns no beats,
// so the shared journey falls back to the scene description.
const SCENE_FRAMES = {
  'input-output': (frame) => frame.phase === 'init',
  'req-root-counts': (frame) => frame.phase === 'init',
  'chosen-visit-check': (frame) => frame.phase === 'visit',
  'intuition-missing-not-leaf': (frame) => frame.phase === 'missing_child',
  'intuition-leaf-ends-route': (frame) => frame.phase === 'leaf',
  'chosen-both-children': (frame) => frame.phase === 'compare',
  'chosen-return-shorter': (frame) => frame.phase === 'return',
  'expected-answer': (frame) => frame.phase === 'done',
  'edge-empty-tree': (frame, run) => frame.phase === 'done' && run.nodes.length === 0,
}

export const SCENE_TEXT = {
  'input-output': 'The level-order array becomes a tree. Empty slots are not nodes.',
  'req-root-counts': 'The root is depth 1. The depth we want counts nodes, not edges.',
  'chosen-visit-check': 'Each visited node is checked for children before anything else happens.',
  'intuition-missing-not-leaf': 'A missing child is an empty slot. It is not a route, so we follow the child that exists.',
  'intuition-leaf-ends-route': 'Only a node with no children ends a route. Its depth is a candidate answer.',
  'chosen-both-children': 'With two children, neither route is known yet. We explore both, then compare.',
  'chosen-return-shorter': 'Each node returns one more than the shorter complete route below it.',
  'expected-answer': 'When every route has been checked, the best leaf gives the answer.',
  'edge-empty-tree': 'An empty tree has no routes, so the answer is 0.',
}

const NODE_RADIUS = 22

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const matches = SCENE_FRAMES[scene.id]
  if (!matches) return []
  return run.frames
    .filter(frame => matches(frame, run))
    .map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }))
}

// The tree drawn at the current frame. Nodes not yet visited are faded, so the walk is visible step by step.
function TreeDiagram({ run, frame }) {
  const nodeId = frame.nodeId ?? null
  const current = frame.index ?? 0
  const route = nodeId === null ? [] : routeTo(run.nodes, nodeId)
  const onRoute = new Set(route.map(node => node.id))
  const seen = node => node.visitAt !== undefined && node.visitAt <= current
  const emptySlots = run.nodes.flatMap(node => {
    if (!seen(node)) return []
    const position = run.positions[node.id]
    const slots = []
    if (node.left === null) slots.push({ key: `${node.id}-L`, x: position.x - 45, y: position.y + 100 })
    if (node.right === null) slots.push({ key: `${node.id}-R`, x: position.x + 45, y: position.y + 100 })
    return slots
  })
  return <div style={{ overflow: 'auto', margin: '8px 0' }} aria-label="Binary tree with the current route highlighted">
    <svg width={run.width} height={run.height} role="img" aria-label={`Current node: ${nodeId === null ? 'none' : run.nodes[nodeId].val}`}>
      {run.nodes.filter(node => node.parent !== null).map(node => {
        const from = run.positions[node.parent]
        const to = run.positions[node.id]
        const lit = onRoute.has(node.id) && onRoute.has(node.parent)
        return <line key={`e${node.id}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
          stroke={lit ? 'var(--primary)' : 'var(--border)'} strokeWidth={lit ? 3 : 1.5} opacity={seen(node) ? 1 : 0.3} />
      })}
      {emptySlots.map(slot => <g key={slot.key}>
        <circle cx={slot.x} cy={slot.y} r={NODE_RADIUS - 6} fill="none" stroke="var(--border)" strokeDasharray="4 3" />
        <text x={slot.x} y={slot.y + 4} textAnchor="middle" fontSize="10" fill="var(--text)">empty</text>
      </g>)}
      {run.nodes.map(node => {
        const position = run.positions[node.id]
        const isCurrent = node.id === nodeId
        const isLeaf = node.left === null && node.right === null
        const isBest = frame.bestLeaf === node.id
        const fill = isCurrent || isBest ? 'var(--primary)' : 'var(--surface)'
        const stroke = isLeaf ? 'var(--primary)' : 'var(--border)'
        return <g key={node.id} transform={`translate(${position.x} ${position.y})`} opacity={seen(node) ? 1 : 0.3}>
          <title>{`Node ${node.val}${isLeaf ? ', leaf' : ''}, depth ${node.depth}`}</title>
          <circle r={NODE_RADIUS} fill={fill} stroke={stroke} strokeWidth={isLeaf ? 3 : 1.5} />
          <text textAnchor="middle" y="5" fontSize="13" fontFamily="monospace" fill={isCurrent || isBest ? 'var(--on-primary, #fff)' : 'var(--text)'}>{node.val}</text>
        </g>
      })}
    </svg>
  </div>
}

// The comparison the current frame makes, written out with its two sides and the verdict.
function CompareRow({ compare }) {
  const shown = value => value ?? 'none yet'
  return <section aria-label="Comparison" style={{ margin: '8px 0' }}>
    <p>
      <strong>{compare.left.label}</strong> {shown(compare.left.value)} {compare.op} <strong>{compare.right.label}</strong> {shown(compare.right.value)}
    </p>
    <p>{compare.verdict}</p>
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames.find(item => SCENE_FRAMES[scene.id]?.(item, run)) ?? run?.frames[0]
  const text = beat?.narration ?? SCENE_TEXT[scene.id] ?? scene.title

  if (!run || !frame) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>

  if (!run.nodes.length) return <>
    <p>{text}</p>
    <p>The tree is empty, so there is no route. Result: <output>{run.result}</output></p>
  </>

  return <>
    <p>{text}</p>
    <TreeDiagram run={run} frame={frame} />
    <p>Best route so far: <output>{frame.minDepth === Infinity ? 'none yet' : frame.minDepth}</output></p>
    {frame.compare && <CompareRow compare={frame.compare} />}
    {frame.phase === 'done' && <p>Answer: <output>{run.result}</output></p>}
  </>
}
