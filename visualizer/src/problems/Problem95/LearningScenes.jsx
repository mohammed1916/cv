// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { phases } from './algorithm.js'

const MAX_CELLS = 24
const GRID_LIMIT = 36

const PHASE_BY_SCENE = {
  'choose-root': 'choose_root',
  'empty-range': 'base',
  'base-case': 'base',
  'build-subtrees': 'build_subtrees',
  'combine': 'combine',
  'combine-roots': 'combine',
  'done': 'done',
  'complete': 'done',
}

const CELL_BASE = { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }
const CELL_STATE = {
  left: { background: 'var(--surface)', color: 'var(--text)' },
  right: { background: 'var(--surface)', color: 'var(--text)' },
  root: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  added: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  old: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
}

// Phase used for a scene: an explicit map, or the scene id with dashes turned into underscores.
function phaseFor(sceneId) {
  if (PHASE_BY_SCENE[sceneId]) return PHASE_BY_SCENE[sceneId]
  const guess = String(sceneId ?? '').replace(/-/g, '_')
  return phases.some(p => p.id === guess) ? guess : null
}

// Lays out one tree: x is the inorder position, y is the depth. Returns drawable nodes and edges.
function layoutTree(tree, width, height) {
  const nodes = []
  const edges = []
  let depthMax = 0
  const walk = (node, depth) => {
    if (!node) return null
    depthMax = Math.max(depthMax, depth)
    const left = walk(node.left, depth + 1)
    const self = { id: nodes.length, val: node.val, depth }
    nodes.push(self)
    if (left) edges.push({ from: left.id, to: self.id })
    const right = walk(node.right, depth + 1)
    if (right) edges.push({ from: self.id, to: right.id })
    return self
  }
  walk(tree, 0)
  const pad = 14
  const count = nodes.length
  const xStep = count > 1 ? (width - pad * 2) / (count - 1) : 0
  const yStep = depthMax > 0 ? (height - pad * 2) / depthMax : 0
  const placed = nodes.map((node, index) => ({ ...node, x: pad + (count > 1 ? index * xStep : (width - pad * 2) / 2), y: pad + node.depth * yStep }))
  return { nodes: placed, edges: edges.map(e => ({ a: placed[e.from], b: placed[e.to] })) }
}

// One tree as a small SVG. The root is highlighted, so the shape and its root are both visible.
function TreeSvg({ tree, highlight }) {
  const W = 120
  const H = 100
  const { nodes, edges } = layoutTree(tree, W, H)
  return <svg width={W} height={H} role="img" aria-label={`Tree with root ${tree?.val ?? 'none'}`} style={{ border: '1px solid var(--border)', borderRadius: 6, background: highlight ? 'var(--surface)' : 'transparent' }}>
    {edges.map((e, i) => <line key={i} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} stroke="var(--border)" strokeWidth="1.5" />)}
    {nodes.map(node => <g key={node.id}>
      <circle cx={node.x} cy={node.y} r="10" fill={node.depth === 0 && highlight ? 'var(--primary)' : 'var(--surface)'} stroke="var(--border)" />
      <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize="11" fontFamily="monospace" fill={node.depth === 0 && highlight ? 'var(--on-primary, #fff)' : 'var(--text)'}>{node.val}</text>
    </g>)}
  </svg>
}

// The values 1..n as a row. Values left of the root form the left range, values right of it the right range.
function NumberLine({ n, root }) {
  const cells = Array.from({ length: n }, (_, k) => k + 1)
  return <div aria-label={`Values 1 to ${n}, root ${root}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map(value => {
      const state = value === root ? 'root' : value < root ? 'left' : 'right'
      const caption = value === root ? 'root' : value < root ? 'left' : 'right'
      return <span key={value} style={{ ...CELL_BASE, ...CELL_STATE[state] }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{caption}</small>
      </span>
    })}
  </div>
}

// Choosing a root: the number line shows which values go to each side.
function ChooseRootScene({ frame, n }) {
  return <>
    <NumberLine n={n} root={frame.root} />
    <p>{frame.why}</p>
  </>
}

// Empty range: the only shape for no values is the empty tree.
function BaseScene({ frame }) {
  return <>
    <div aria-label="Empty tree" style={{ ...CELL_BASE, minWidth: 80, margin: '8px 0' }}>
      <span>empty</span>
      <small style={{ fontSize: '0.7em' }}>one shape</small>
    </div>
    <p>{frame.message}</p>
    <p>{frame.why}</p>
  </>
}

// Pairing: each left shape is paired with each right shape. The grid shows every pair once.
function PairingScene({ frame }) {
  const L = frame.leftCount ?? 0
  const R = frame.rightCount ?? 0
  const pairs = L * R
  return <>
    <p>{frame.why}</p>
    <p>Left shapes: <output>{L}</output>. Right shapes: <output>{R}</output>. Pairs under root {frame.root}: <output>{pairs}</output>.</p>
    {pairs <= GRID_LIMIT
      ? <div aria-label={`${L} by ${R} pairs`} style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(R, 1)}, 22px)`, gap: 4, margin: '8px 0' }}>
        {Array.from({ length: pairs }, (_, k) => <span key={k} style={{ ...CELL_BASE, minWidth: 22, padding: '2px 0', background: 'var(--primary)', color: 'var(--on-primary, #fff)' }}>{k + 1}</span>)}
      </div>
      : <p><em>{pairs} pairs are too many to draw one by one; the count above is the number that matters.</em></p>}
  </>
}

// Combining: the trees added for this root are drawn. Earlier trees are shown dimmed.
function CombineScene({ frame }) {
  const all = frame.trees ?? []
  const added = frame.newCount ? all.slice(all.length - frame.newCount) : []
  const shown = added.slice(0, MAX_CELLS)
  return <>
    <p>{frame.why}</p>
    <div aria-label={`New trees with root ${frame.root}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
      {shown.map((tree, k) => <TreeSvg key={k} tree={tree} highlight />)}
    </div>
    {added.length > MAX_CELLS && <p><em>Showing {MAX_CELLS} of {added.length} new trees.</em></p>}
    <p>Running total: <output>{all.length}</output> tree(s).</p>
  </>
}

// Completion: the full set of trees. Only the first trees are drawn, but the total is always exact.
function DoneScene({ frame, n }) {
  const all = frame.trees ?? []
  const shown = all.slice(0, MAX_CELLS)
  return <>
    <p>{frame.why}</p>
    <div aria-label={`All trees for n = ${n}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
      {shown.map((tree, k) => <TreeSvg key={k} tree={tree} highlight={false} />)}
    </div>
    {all.length > MAX_CELLS && <p><em>Showing {MAX_CELLS} of {all.length} trees.</em></p>}
    <p>Total: <output>{all.length}</output> structurally unique tree(s) on values 1..{n}.</p>
  </>
}

// Chooses the picture for one frame, based on its phase.
function FramePicture({ frame, run }) {
  const n = run.input
  switch (frame.phase) {
    case 'choose_root': return <ChooseRootScene frame={frame} n={n} />
    case 'base': return <BaseScene frame={frame} />
    case 'build_subtrees': return <PairingScene frame={frame} />
    case 'combine': return <CombineScene frame={frame} />
    case 'done': return <DoneScene frame={frame} n={n} />
    default: return <p>{frame.message}</p>
  }
}

// Returns the steps for one scene: one entry per frame of its phase, with the frame's own text.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = phaseFor(scene.id)
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why ?? ''}`.trim(), frame }))
}

export default function LearningScenes({ scene, run }) {
  const phase = phaseFor(scene.id)
  if (!run || !phase) return <p>{scene.title}</p>
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <FramePicture frame={frame} run={run} />
  </li>)}</ol>
}
