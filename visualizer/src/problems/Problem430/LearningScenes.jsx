// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids for the guided story. Wire these into storyGuide.guidedTutorial when it is added.
export const LEARNING_SCENES = [
  { id: 'req-flatten', title: 'What has to change' },
  { id: 'req-order', title: 'Depth-first order' },
  { id: 'edge-no-child', title: 'A node without a child list' },
  { id: 'impl-visit', title: 'Visit and check the child pointer' },
  { id: 'impl-save', title: 'Save the next pointer' },
  { id: 'impl-recurse', title: 'Flatten the child first' },
  { id: 'impl-splice', title: 'Splice the child in' },
  { id: 'impl-tail', title: 'Walk to the tail' },
  { id: 'impl-link', title: 'Reattach the saved chain' },
  { id: 'impl-advance', title: 'Advance on this line' },
  { id: 'impl-done', title: 'Read the flat list' },
]

const IMPLEMENTATION_FILTERS = {
  'impl-visit': frame => frame.phase === 'visit' && frame.depth === 0,
  'impl-save': frame => frame.phase === 'save',
  'impl-recurse': frame => frame.depth > 0 && frame.phase === 'visit',
  'impl-splice': frame => frame.phase === 'splice',
  'impl-tail': frame => frame.phase === 'tail',
  'impl-link': frame => frame.phase === 'link',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'req-flatten': 'Every node can have a child list. The result must be one list in depth-first order: a node comes first, then its whole child list, then the rest of its own line. Every child pointer is cleared, and prev and next must be correct in both directions.',
  'req-order': 'Each node is followed by its child subtree before the rest of its own line. Walking next pointers from the head gives this order, and it is the order the answer must have.',
  'edge-no-child': 'A node with no child pointer needs no work. The walk just moves to its next node. The sample below has no child lists at all, so the loop only visits and advances.',
}

// Authored sample input for the no-child scene. It is not a statement example.
const SAMPLE_TEXT = '6->2->9->null'
const sampleFrames = buildTrace(parseInput(SAMPLE_TEXT)).frames

const CELL = {
  base: { minWidth: 34, height: 34, padding: '0 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 700, background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  saved: { outline: '2px solid #d97706' },
  flat: { outline: '2px solid #16a34a' },
}

// Every node reachable from the head by next pointers, or through child lists not yet flattened.
function reachable(nodes, headId) {
  const byId = new Map(nodes.map(node => [node.id, node]))
  const seen = new Set()
  const walk = startId => {
    for (let cur = startId; cur !== null && cur !== undefined && !seen.has(cur); cur = byId.get(cur).next) {
      seen.add(cur)
      if (byId.get(cur).child !== null) walk(byId.get(cur).child)
    }
  }
  walk(headId)
  return seen
}

// One line of nodes, drawn left to right. A child list hangs below its parent node.
function Line({ byId, startId, frame }) {
  const items = []
  const seen = new Set()
  for (let cur = startId; cur !== null && cur !== undefined && !seen.has(cur); cur = byId.get(cur).next) {
    seen.add(cur)
    const node = byId.get(cur)
    const marks = []
    if (cur === frame.cur) marks.push('current')
    if (cur === frame.saved) marks.push('saved next')
    if (cur === frame.flat) marks.push('flattened child')
    items.push(<span key={cur} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, margin: '0 6px 6px 0' }}>
      <span aria-label={`Node ${node.val}`} style={{
        ...CELL.base,
        ...(cur === frame.cur ? CELL.current : {}),
        ...(cur === frame.saved ? CELL.saved : {}),
        ...(cur === frame.flat ? CELL.flat : {}),
      }}>{node.val}</span>
      {marks.length > 0 && <small>{marks.join(', ')}</small>}
      {node.child !== null && <span style={{ marginLeft: 6, paddingLeft: 6, borderLeft: '2px dashed var(--border)' }}>
        <small>child list</small>
        <Line byId={byId} startId={node.child} frame={frame} />
      </span>}
    </span>)
  }
  return <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start' }}>{items}</div>
}

// One frame of the run: the list as it stands, with the saved chain shown aside when it is detached.
function ListFrame({ frame }) {
  const byId = new Map(frame.nodes.map(node => [node.id, node]))
  const head = frame.order[0]
  const live = reachable(frame.nodes, head)
  const held = frame.saved !== null && frame.saved !== undefined && !live.has(frame.saved) ? frame.saved : null
  return <figure aria-label="List state" style={{ margin: '8px 0' }}>
    <Line byId={byId} startId={head} frame={frame} />
    {held !== null && <div style={{ marginTop: 8 }}>
      <small>held aside: the saved next chain, not yet reattached</small>
      <Line byId={byId} startId={held} frame={frame} />
    </div>}
    <figcaption>{frame.message}</figcaption>
  </figure>
}

function ImplementationScene({ scene, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[scene.id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <ListFrame frame={frame} />
  </li>)}</ol>
}

// Narration for the walkthrough. Implementation scenes narrate each frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: frame.why,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    if (!run) return <p>{scene.title}</p>
    return <ImplementationScene scene={scene} run={run} />
  }

  if (id === 'req-flatten') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run?.frames?.[0] && <ListFrame frame={run.frames[0]} />}
  </>

  if (id === 'req-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <p>Flattened order: <output>{run.result.join(' -> ')}</output></p>}
  </>

  if (id === 'edge-no-child') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ListFrame frame={sampleFrames[0]} />
    <ListFrame frame={sampleFrames[sampleFrames.length - 1]} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
