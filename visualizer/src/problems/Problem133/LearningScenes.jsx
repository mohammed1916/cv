// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

// Each scene groups the trace frames that run one part of the pseudocode.
const SCENE_GROUPS = {
  'entry': { title: 'Start at the root', phases: ['start', 'check-null'] },
  'map-and-queue': { title: 'Create the map and queue', phases: ['init-map', 'init-queue', 'clone-start'] },
  'pop-neighbours': { title: 'Pop a node and take its neighbours', phases: ['check-queue', 'pop', 'next-neighbor'] },
  'check-clone': { title: 'Clone or reuse a neighbour', phases: ['check-neighbor', 'clone-node', 'enqueue'] },
  'link-edge': { title: 'Link the copies', phases: ['clone-edge'] },
  'finish': { title: 'Finish and return the root copy', phases: ['queue-empty', 'done'] },
}

const SCENE_TEXT = {
  'entry': 'The walk starts at the original root. Nothing is copied until we know the root exists.',
  'map-and-queue': 'The map records original to copy, so each node is copied once. The queue holds nodes whose neighbours are still unchecked.',
  'pop-neighbours': 'Each loop takes the oldest queued node and walks its neighbour list one entry at a time.',
  'check-clone': 'If a neighbour already has a copy, we reuse it. Otherwise we create the copy and queue it.',
  'link-edge': 'The copy of the current node gets the copy of the neighbour appended to its neighbour list.',
  'finish': 'When the queue is empty, every reachable node has a copy and the root copy is returned.',
}

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 34 },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  neighbor: { background: 'var(--accent, #f59e0b)', color: '#111', fontWeight: 700 },
  cloned: { background: 'var(--surface-strong, #e2e8f0)', color: 'var(--text)' },
}

// Original graph drawn on a circle. The current node, its neighbour, and the edge between them are highlighted.
function GraphBoard({ graph, frame }) {
  const n = graph.numNodes
  const size = 220
  const c = size / 2
  const r = size / 2 - 30
  const pos = id => {
    const angle = (2 * Math.PI * (id - 1)) / n - Math.PI / 2
    return { x: c + r * Math.cos(angle), y: c + r * Math.sin(angle) }
  }
  const activeEdge = frame.activeEdge
  const isActiveEdge = (u, v) => activeEdge && ((activeEdge.from === u && activeEdge.to === v) || (activeEdge.from === v && activeEdge.to === u))
  return <svg role="img" aria-label="Original graph" width={size} height={size} style={{ maxWidth: '100%', margin: '8px 0' }}>
    {graph.edges.map(e => {
      const a = pos(e.u), b = pos(e.v)
      const hot = isActiveEdge(e.u, e.v)
      return <line key={e.key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={hot ? 'var(--primary)' : 'var(--border)'} strokeWidth={hot ? 3 : 1.5} />
    })}
    {graph.nodes.map(node => {
      const p = pos(node.id)
      const isCurrent = node.id === (frame.curr ?? frame.activeOriginalNode)
      const isNeighbor = node.id === frame.neighbor
      const fill = isCurrent ? 'var(--primary)' : isNeighbor ? 'var(--accent, #f59e0b)' : 'var(--surface)'
      const ink = isCurrent ? 'var(--on-primary, #fff)' : 'var(--text)'
      return <g key={node.id}>
        <circle cx={p.x} cy={p.y} r={14} fill={fill} stroke="var(--border)" />
        <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontFamily="monospace" fill={ink}>{node.val}</text>
      </g>
    })}
  </svg>
}

// The copies made so far, each with its neighbour list. The copy just linked is highlighted.
function CloneList({ frame }) {
  const entries = Object.values(frame.clones)
  if (!entries.length) return <small>no copies yet</small>
  return <ul aria-label="Copies so far" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {entries.map(copy => {
      const state = copy.val === frame.activeCloneNode ? 'current' : 'cloned'
      return <li key={copy.val} style={{ ...CELL.base, ...CELL[state], flexDirection: 'column', alignItems: 'flex-start' }}>
        <span>{copy.val}' → [{copy.neighbors.map(v => `${v}'`).join(', ')}]</span>
      </li>
    })}
  </ul>
}

// The queue drawn front to back. The front item is the next one to pop.
function QueueChips({ queue }) {
  if (!queue.length) return <small>queue is empty</small>
  return <ol aria-label="Queue, front first" style={{ listStyle: 'none', padding: 0, display: 'flex', gap: 4 }}>
    {queue.map((val, index) => <li key={`${val}-${index}`} style={{ ...CELL.base, ...(index === 0 ? CELL.current : CELL.plain) }}>{val}</li>)}
  </ol>
}

// One frame: the line that runs, what it means, and the state it leaves behind.
function FrameCard({ frame, graph }) {
  return <li style={{ marginBottom: 12 }}>
    <p><strong>Line {frame.activeLine}.</strong> {frame.message}</p>
    <p>{frame.why}</p>
    <GraphBoard graph={graph} frame={frame} />
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div><small>Queue</small><QueueChips queue={frame.queue} /></div>
      <div><small>Current and neighbour</small>
        <p style={{ margin: '4px 0' }}>
          {frame.curr != null ? <span style={{ ...CELL.base, ...CELL.current }}>{frame.curr}</span> : <small>none</small>}
          {' '}{frame.neighbor != null ? <span style={{ ...CELL.base, ...CELL.neighbor }}>{frame.neighbor}</span> : null}
        </p>
      </div>
    </div>
    <div><small>Copies</small><CloneList frame={frame} /></div>
  </li>
}

function sceneFrames(scene, run) {
  const group = SCENE_GROUPS[scene?.id]
  if (!group || !run?.frames) return []
  return run.frames.filter(frame => group.phases.includes(frame.phase))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const group = SCENE_GROUPS[scene?.id]
  if (!group) return []
  const frames = sceneFrames(scene, run)
  if (!frames.length) return []
  return frames.map(frame => ({
    title: group.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  const group = SCENE_GROUPS[scene?.id]
  if (!group) return null
  if (!run?.originalGraph) return <p>Run the trace to see this step.</p>
  const frames = sceneFrames(scene, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const graph = run.originalGraph
  if (!graph.numNodes) return <p>The graph is empty, so there is nothing to copy.</p>
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ol style={{ listStyle: 'none', padding: 0 }}>
      {frames.map((frame, index) => <FrameCard key={index} frame={frame} graph={graph} />)}
    </ol>
  </>
}
