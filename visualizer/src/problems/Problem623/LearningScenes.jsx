// Guided-story scenes for Problem 623. Every beat points at a real frame from buildTrace in algorithm.js.

const NEW_NODE = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const ACTIVE = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'

// Which trace phases each story scene draws from, keyed by the storyGuide phase names.
const PHASE_OF_SCENE = { start: 'start', inspect: 'descend', update: 'insert', done: 'done' }

function listOf(values) {
  return values.length ? values.join(', ') : 'none'
}

function sceneNarration(sceneId, frame, run) {
  const snap = frame.snapshot ?? {}
  const { value: v, depth: d } = snap
  if (sceneId === 'start') {
    return d === 1
      ? `The new row goes at depth 1, so ${v} becomes a new root and the whole old tree hangs below it on the left.`
      : `The new row goes at depth ${d}. Every node one level above it gets two new children holding ${v}, and the old subtrees move down with them.`
  }
  if (sceneId === 'inspect') {
    if (frame.phase === 'start') {
      return 'The row just above the insertion depth is the root itself, so there is nothing to walk down to.'
    }
    return `Walk down to depth ${d}. The nodes on that row are ${listOf(snap.rowValues)}, and each one will receive a new pair of children.`
  }
  if (sceneId === 'update') {
    if (frame.phase === 'insert' && snap.parentValue === undefined) {
      return `The old root becomes the left child of a new root with value ${v}, and the right side stays empty.`
    }
    return `Node ${snap.parentValue} gets a new left child ${v} that keeps its old left subtree, and a new right child ${v} that keeps its old right subtree.`
  }
  if (sceneId === 'done') {
    const inserted = snap.inserted ?? 0
    const count = inserted === 0 ? 'No new nodes were added.' : `All ${inserted} new node${inserted === 1 ? ' is' : 's are'} in place.`
    return `${count} Reading the tree level by level gives [${(frame.result ?? []).map(x => (x === null ? 'null' : x)).join(', ')}].`
  }
  return frame.message
}

// Returns the beats for one story scene. Each beat is { title, narration, frame }.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const sceneId = scene.id
  const phase = PHASE_OF_SCENE[sceneId]
  if (!phase) return [{ title: scene.title, narration: `${scene.title}.`, frame: null }]
  if (!run?.frames?.length) return []
  let frames = run.frames.filter(frame => frame.phase === phase)
  // With depth 2 there is no walk, so the inspect scene reuses the start frame, whose row is the root.
  if (sceneId === 'inspect' && frames.length === 0) frames = run.frames.filter(frame => frame.phase === 'start')
  if (sceneId === 'update' && frames.length === 0) {
    const done = run.frames.find(frame => frame.phase === 'done')
    return done ? [{ title: scene.title, narration: 'No node reaches the row above the insertion depth, so nothing is inserted and the tree is unchanged.', frame: done }] : []
  }
  return frames.map(frame => ({ title: scene.title, narration: sceneNarration(sceneId, frame, run), frame }))
}

// One scene: the row being changed, the node being updated, and the level-order result when done.
export default function LearningScenes({ scene, beat, run }) {
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const snap = frame.snapshot ?? {}
  if (frame.phase === 'done') {
    return <>
      <p role="status">{beat.narration}</p>
      <p>Result: <code>[{(frame.result ?? []).map(x => (x === null ? 'null' : x)).join(', ')}]</code></p>
    </>
  }
  return <>
    <p>New value: <strong>{snap.value}</strong>, depth: <strong>{snap.depth}</strong></p>
    <div role="img" aria-label="Nodes on the row above the insertion depth" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {(snap.rowValues ?? []).map((value, i) => {
        const isParent = frame.phase === 'insert' && value === snap.parentValue && i === snap.parentRowIndex
        return <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', border: '1px solid var(--border)', background: isParent ? ACTIVE : 'var(--surface)', color: 'var(--text)' }}>{value}</div>
      })}
    </div>
    {frame.phase === 'insert' && snap.parentValue !== undefined && <p>New children under {snap.parentValue}: <span style={{ background: NEW_NODE, padding: '0 6px', fontFamily: 'monospace' }}>{snap.value}</span> on the left and <span style={{ background: NEW_NODE, padding: '0 6px', fontFamily: 'monospace' }}>{snap.value}</span> on the right.</p>}
    {frame.phase === 'insert' && snap.parentValue === undefined && <p>New root: <strong>{snap.value}</strong></p>}
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
