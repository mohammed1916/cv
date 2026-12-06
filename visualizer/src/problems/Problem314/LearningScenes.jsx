// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the tree placed by column (x) and depth (y), using only the nodes the frame has already reached.

const PHASE_SCENE = { init: 'start-root', visit: 'visit-node', enqueue: 'queue-child', done: 'read-columns' }

const SCENE_TEXT = {
  'start-root': 'The queue starts with the root at column 0. No column has a value yet.',
  'visit-node': 'Take the front of the queue, then append its value to the column it sits in.',
  'queue-child': 'A child goes into the queue one column left (−1) or right (+1) of its parent.',
  'read-columns': 'The queue is empty, so every node has been visited. Read the columns from left to right.',
}

const COLUMN_GAP = 56
const LEVEL_GAP = 52

// The beat for each frame. Frames that share a phase share a scene, so each step of the code has its own picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return run.frames
    .filter(frame => PHASE_SCENE[frame.phase] === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why ?? frame.message, frame }))
}

// Draws only the nodes the frame has reached: visited, queued, or the node being handled now.
function TreePlacement({ run, frame }) {
  const nodes = run.nodes
  const placed = nodes.filter(node => node.col !== null)
  if (!placed.length) return <p>The tree is empty, so there is no node to place.</p>

  const cols = placed.map(node => node.col)
  const minCol = Math.min(...cols)
  const maxCol = Math.max(...cols)
  const maxDepth = Math.max(...placed.map(node => node.depth))
  const x = col => 30 + (col - minCol) * COLUMN_GAP
  const y = depth => 24 + depth * LEVEL_GAP
  const width = (maxCol - minCol) * COLUMN_GAP + 60
  const height = 24 + maxDepth * LEVEL_GAP + 34

  const visited = new Set(frame.visited)
  const queued = new Set(frame.queue.map(entry => entry.id))
  const reached = node => visited.has(node.id) || queued.has(node.id) || frame.current === node.id
  const shown = placed.filter(reached)
  const shownIds = new Set(shown.map(node => node.id))

  return <div aria-label="Tree placed by column and depth">
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Binary tree placed by column and depth" style={{ maxWidth: '100%', height: 'auto' }}>
      {shown.map(node => node.children.map(childId => (childId !== null && shownIds.has(childId) ? (
        <line key={`${node.id}-${childId}`} x1={x(node.col)} y1={y(node.depth)} x2={x(nodes[childId].col)} y2={y(nodes[childId].depth)} stroke="#94a3b8" strokeWidth="1.5" />
      ) : null)))}
      {shown.map(node => {
        const current = frame.current === node.id
        const fill = current ? '#fbbf24' : visited.has(node.id) ? '#bbf7d0' : '#bfdbfe'
        return <g key={node.id}>
          <circle cx={x(node.col)} cy={y(node.depth)} r="15" fill={fill} stroke="#334155" />
          <text x={x(node.col)} y={y(node.depth) + 4} textAnchor="middle" fontSize="12" fill="#0f172a">{node.val}</text>
        </g>
      })}
      {Array.from({ length: maxCol - minCol + 1 }, (_, i) => (
        <text key={i} x={x(minCol + i)} y={height - 6} textAnchor="middle" fontSize="11" fill="#64748b">{minCol + i}</text>
      ))}
    </svg>
    <small>Green: visited. Blue: queued. Amber: visited in this step. Numbers under the tree are columns.</small>
  </div>
}

// The columns as they are filled so far, in increasing column order.
function Columns({ frame }) {
  const keys = Object.keys(frame.columns).map(Number).sort((a, b) => a - b)
  if (!keys.length) return <p><em>No column has a value yet.</em></p>
  return <ul aria-label="Columns so far" style={{ listStyle: 'none', padding: 0, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    {keys.map(col => <li key={col} style={{ fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px' }}>
      <strong>column {col}</strong>: [{frame.columns[col].join(', ')}]
    </li>)}
  </ul>
}

// The queue in front-to-back order. Each entry shows the column it is waiting for.
function Queue({ frame }) {
  if (!frame.queue.length) return <p><em>The queue is empty.</em></p>
  return <div aria-label="Queue" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Queue (front on left):</span>
    {frame.queue.map((entry, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{entry.val} @ col {entry.col}</span>)}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames.filter(item => PHASE_SCENE[item.phase] === scene.id).at(-1)
  if (!run || !frame) return <p>{SCENE_TEXT[scene.id] ?? scene.description ?? 'This step does not run for the current input.'}</p>

  return <>
    <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
    <p role="status">{frame.message}</p>
    <TreePlacement run={run} frame={frame} />
    <Queue frame={frame} />
    <Columns frame={frame} />
  </>
}
