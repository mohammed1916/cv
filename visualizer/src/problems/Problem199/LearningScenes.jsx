// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are stable keys for the stage wiring; each id picks the trace frames it shows.

const LEVEL_FILTERS = {
  'rsv-start': frame => frame.phase === 'init',
  'rsv-level': frame => frame.phase === 'level',
  'rsv-dequeue': frame => frame.phase === 'dequeue',
  'rsv-enqueue': frame => frame.phase === 'enqueue-left' || frame.phase === 'enqueue-right',
  'rsv-rightmost': frame => frame.phase === 'rightmost',
  'rsv-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'rsv-start': 'The root goes into the queue first. The queue holds the nodes of the level we are about to read, so it starts with the root alone.',
  'rsv-level': 'The queue holds exactly one level at this point. Its size tells us how many nodes belong to this level, and we process them as a block.',
  'rsv-dequeue': 'We take nodes from the front of the queue in left-to-right order. Only the last node of the level can be seen from the right, so we check each position against the last one.',
  'rsv-enqueue': 'Children are added to the back of the queue, left child first. They wait here and form the next level, so the scan moves down the tree without revisiting nodes.',
  'rsv-rightmost': 'When the position is the last one in the level, that node is the one seen from the right. We record its value and no later node in this level can replace it.',
  'rsv-done': 'The queue is empty, so every level has been read. The recorded values, one per level from top to bottom, are the answer.',
  'rsv-empty': 'An empty tree has no root, so the queue starts empty and the view is an empty list. The code returns before any level is read.',
}

// Own authored input for the empty case, so the scene does not depend on the current run.
const EMPTY_INPUT = '[]'

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = LEVEL_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Rows of the tree by level. Nodes are shown in queue order, so the row reads left to right as the scan does.
function LevelRows({ run, frame }) {
  const depths = new Map()
  for (const node of run.nodes) {
    if (!depths.has(node.depth)) depths.set(node.depth, [])
    depths.get(node.depth).push(node)
  }
  const levelSet = new Set(frame.levelIds)
  const queueSet = new Set(frame.queueIds)
  const rightSet = new Set(frame.rightmostIds)
  const rows = [...depths.entries()].sort((a, b) => a[0] - b[0])
  if (!rows.length) return <p>Empty tree: no nodes.</p>
  return <div aria-label="Tree by level" style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '8px 0' }}>
    {rows.map(([depth, nodes]) => <div key={depth} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
      <small style={{ width: 62 }}>Level {depth + 1}</small>
      {nodes.sort((a, b) => a.id - b.id).map(node => {
        const active = frame.activeId === node.id
        const seen = rightSet.has(node.id)
        const queued = queueSet.has(node.id)
        const inLevel = levelSet.has(node.id)
        const background = active ? 'var(--primary)' : seen ? 'var(--success, #16a34a)' : queued ? 'var(--surface-2, #dbeafe)' : inLevel ? 'var(--surface)' : 'transparent'
        const color = active || seen ? '#fff' : 'var(--text)'
        return <span key={node.id} aria-label={`Node ${node.val}${active ? ', being dequeued' : seen ? ', recorded' : queued ? ', waiting in queue' : ''}`} style={{
          minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 999,
          border: '1px solid var(--border)', background, color, fontWeight: active || seen ? 700 : 400,
        }}>{node.val}</span>
      })}
    </div>)}
  </div>
}

function QueueStrip({ run, frame }) {
  const byId = new Map(run.nodes.map(node => [node.id, node]))
  if (!frame.queueIds.length) return <small>queue is empty</small>
  return <div aria-label="Queue" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
    <span>Queue (front on left):</span>
    {frame.queueIds.map((id, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{byId.get(id)?.val}</span>)}
  </div>
}

function ResultStrip({ frame }) {
  return <p>Recorded so far: <output>{frame.result.length ? `[${frame.result.join(', ')}]` : '[]'}</output></p>
}

export default function LearningScenes({ scene, run }) {
  const filter = LEVEL_FILTERS[scene.id]
  if (scene.id === 'rsv-empty') {
    return <p>{SCENE_TEXT['rsv-empty']} Authored input: <code>{EMPTY_INPUT}</code>.</p>
  }
  if (!filter) return <p>{SCENE_TEXT[scene.id] || ''}</p>
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <LevelRows run={run} frame={frame} />
    <QueueStrip run={run} frame={frame} />
    <ResultStrip frame={frame} />
    <p>{frame.why}</p>
  </li>)}</ol>
}
