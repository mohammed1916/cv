// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs for the edge scenes. They are not statement examples.
export const EDGE_INPUTS = {
  'edge-empty': '[]',
  'edge-single': '[1]',
  'edge-gap': '[4,8,5,11,null,2,6]',
}

const SCENE_TEXT = {
  'input-tree': 'The input is a level-order array: each entry is a node value, or null for a missing child. The tree is rebuilt from it, and the picture below shows the nodes the queue will visit.',
  'queue-root': 'The queue starts with only the root. A queue is first in, first out, so nodes leave in the order they arrived.',
  'freeze-level': 'Before any node is taken, the number of nodes waiting in the queue is frozen as the size of this level. Children added during this level wait behind them for the next level.',
  'dequeue-visit': 'The front node leaves the queue, and its value is appended to the current row. Taking from the front keeps left-to-right order inside the level.',
  'enqueue-children': 'Each present child joins the back of the queue. A missing child adds nothing. These children belong to the next level, not the row being built now.',
  'save-level': 'When the frozen count has been taken, the row is complete. It is appended to the result, and the next level starts from what remains in the queue.',
  'reverse-levels': 'The loop stops when the queue is empty. The saved levels run top-down, so reversing their order puts the deepest level first. The order inside each level stays the same.',
  'edge-empty': 'An empty array has no root. The queue is never filled, the loop never runs, and the result is an empty list.',
  'edge-single': 'A single root is one level. It is saved as a row of one value, and reversing a list of one row changes nothing.',
  'edge-gap': 'Here the node 8 has a missing right child, so nothing is added for it. The levels still keep every present node, and the gap does not shift the nodes on the next level.',
}

const STATE_STYLE = {
  active: { fill: 'var(--primary)', stroke: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  done: { fill: 'var(--success, #22c55e)', stroke: 'var(--success, #22c55e)', color: '#fff' },
  queued: { fill: 'var(--surface)', stroke: 'var(--primary)', color: 'var(--text)' },
  waiting: { fill: 'var(--surface)', stroke: 'var(--border)', color: 'var(--text)', opacity: 0.5 },
}

const CHIP = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, padding: '4px 6px',
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)',
}

// The tree from one frame. Node colour says whether it is being handled, already visited, queued, or still waiting.
function TreeDiagram({ frame }) {
  const nodes = frame?.allNodes ?? []
  if (!nodes.length) return <p><em>The tree is empty, so there is nothing to draw.</em></p>
  const pos = frame.positions
  const xs = nodes.map(n => pos.get(n.id).x)
  const ys = nodes.map(n => pos.get(n.id).y)
  const width = Math.max(...xs) + 40
  const height = Math.max(...ys) + 40
  const stateOf = id => frame.activeIds.has(id) ? 'active' : frame.visitedIds.has(id) ? 'done' : frame.queueIds.has(id) ? 'queued' : 'waiting'
  return <svg role="img" aria-label="Binary tree for this step" viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: 420, margin: '8px 0' }}>
    {frame.edges.map(edge => {
      const a = pos.get(edge.fromId), b = pos.get(edge.toId)
      return <line key={`${edge.fromId}-${edge.toId}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border)" strokeWidth={2} />
    })}
    {nodes.map(node => {
      const p = pos.get(node.id)
      const style = STATE_STYLE[stateOf(node.id)]
      return <g key={node.id} opacity={style.opacity ?? 1}>
        <circle cx={p.x} cy={p.y} r={18} fill={style.fill} stroke={style.stroke} strokeWidth={2} />
        <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={13} fontFamily="monospace" fill={style.color}>{node.val}</text>
      </g>
    })}
  </svg>
}

// The queue from one frame, front on the left. The first `highlight` entries are this level.
function QueueStrip({ frame, highlight = 0 }) {
  const queue = frame?.queue ?? []
  if (!queue.length) return <p><em>The queue is empty.</em></p>
  return <div aria-label="Queue, front on the left" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0', alignItems: 'flex-start' }}>
    <span>Queue:</span>
    {queue.map((item, index) => <span key={`${item.id}-${index}`} style={{
      ...CHIP,
      ...(index < highlight ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 } : {}),
    }}>
      <span>{item.val}</span>
      <small style={{ fontSize: '0.7em' }}>{index === 0 ? 'front' : index === queue.length - 1 ? 'back' : ''}</small>
    </span>)}
  </div>
}

// The saved rows, in the order they were saved, and the row being built.
function Rows({ frame }) {
  const levels = frame?.levels ?? []
  return <div aria-label="Saved levels" style={{ margin: '8px 0' }}>
    <p>Saved levels so far: <output>{levels.length ? levels.map(l => `[${l.join(', ')}]`).join(' ') : 'none'}</output></p>
    {frame?.currentLevel?.length ? <p>Row being built: <output>[{frame.currentLevel.join(', ')}]</output></p> : null}
  </div>
}

function Outcome({ run }) {
  return <p>Result for the current input: <output>{JSON.stringify(run.result)}</output></p>
}

function EdgeExample({ sceneId }) {
  const sample = buildTrace(parseInput(EDGE_INPUTS[sceneId]))
  return <section aria-label="Edge example">
    <p>Example input: <code>{EDGE_INPUTS[sceneId]}</code></p>
    <TreeDiagram frame={sample.frames[0]} />
    <p>Result for this example: <output>{JSON.stringify(sample.result)}</output></p>
  </section>
}

// Scene content for each id. Frames are passed in by getLearningSteps; when a beat has no frame, the first frame of the run is used.
export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.description ?? scene.title
  if (id in EDGE_INPUTS) return <>
    <p>{text}</p>
    <EdgeExample sceneId={id} />
  </>
  if (!run) return <p>{text}</p>
  const frame = beat?.frame ?? run.frames[0]

  if (id === 'input-tree') return <>
    <p>{text}</p>
    <TreeDiagram frame={run.frames[0]} />
  </>

  if (id === 'queue-root') return <>
    <p>{text}</p>
    <TreeDiagram frame={frame} />
    <QueueStrip frame={frame} />
  </>

  if (id === 'freeze-level') return <>
    <p>{text}</p>
    <TreeDiagram frame={frame} />
    <QueueStrip frame={frame} highlight={frame.remaining} />
    <p>Frozen size of this level: <output>{frame.remaining}</output></p>
  </>

  if (id === 'dequeue-visit' || id === 'enqueue-children') return <>
    <p>{text}</p>
    <TreeDiagram frame={frame} />
    <QueueStrip frame={frame} />
    <Rows frame={frame} />
  </>

  if (id === 'save-level') return <>
    <p>{text}</p>
    <Rows frame={frame} />
    <TreeDiagram frame={frame} />
  </>

  if (id === 'reverse-levels') return <>
    <p>{text}</p>
    <p>Before reversing: <output>{frame.levels.map(l => `[${l.join(', ')}]`).join(' ') || 'none'}</output></p>
    <p>After reversing: <output>{(frame.reversedLevels ?? []).map(l => `[${l.join(', ')}]`).join(' ') || 'none'}</output></p>
    <Outcome run={run} />
  </>

  return <p>{text}</p>
}

// Authored beats per scene. Implementation scenes use the trace frames of the matching phase, so the picture is the real state.
const PHASE_FOR_SCENE = {
  'queue-root': 'init',
  'freeze-level': 'level-start',
  'dequeue-visit': ['dequeue', 'visit'],
  'enqueue-children': 'enqueue',
  'save-level': 'level-done',
  'reverse-levels': 'done',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  if (scene.id in EDGE_INPUTS) return [{ title: scene.title, narration: text }]
  if (scene.id === 'input-tree') return [{ title: scene.title, narration: text, frame: run.frames[0] }]
  const phases = [PHASE_FOR_SCENE[scene.id]].flat()
  if (!PHASE_FOR_SCENE[scene.id]) return [{ title: scene.title, narration: text }]
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.why ?? frame.message}`, frame }))
}
