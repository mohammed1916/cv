// Scenes for the guided story. Each beat points at a real trace frame from algorithm.js.
// Narration is written here from the frame numbers, not copied from the trace messages.

const SCENE_PHASES = {
  start: ['start'],
  collect: ['subtree'],
  check: ['check'],
  answer: ['done'],
}

// Find the node's value in the tree the trace was built from, so narration can name it.
function valueOf(root, id) {
  if (!root) return null
  const stack = [root]
  while (stack.length) {
    const node = stack.pop()
    if (node.id === id) return node.value
    if (node.left) stack.push(node.left)
    if (node.right) stack.push(node.right)
  }
  return null
}

function narrate(frame, run) {
  if (frame.phase === 'start') {
    return 'Nothing is cut yet. We add up every subtree from the bottom, so each possible cut can be compared with half of the whole tree.'
  }
  if (frame.phase === 'subtree') {
    const value = valueOf(run?.root, frame.node)
    return `The subtree whose top node holds ${value} now has a sum of ${frame.sum}. Both of its children have already reported, so this sum goes into the list.`
  }
  if (frame.phase === 'check') {
    if (frame.target === null) {
      return `The whole tree sums to ${frame.sum}, which is odd. Two equal halves need an even total, so no single cut can balance the tree.`
    }
    return `The whole tree sums to ${frame.sum}, so each half must be ${frame.target}. We look through the recorded sums, leaving out the root, for a ${frame.target}.`
  }
  if (frame.result) {
    return `Some lower subtree sums to ${frame.target !== null ? frame.target : 'half the total'}. Cutting the edge above it leaves two parts with equal sums.`
  }
  return 'No lower subtree reaches half of the total, and the total is odd or no match exists, so no single cut balances the tree.'
}

// Pure beat builder. Scenes map to trace phases; an unknown scene shows every frame.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames)) return []
  const phases = SCENE_PHASES[scene.id]
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  if (!frames.length) {
    return [{ title: scene.title ?? scene.id, narration: 'This tree gives no frames for this scene.' }]
  }
  return frames.map(frame => ({ title: scene.title ?? scene.id, narration: narrate(frame, run), frame }))
}

const CHIP_BASE = { minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: 'var(--surface)' }
const CURRENT = { background: 'color-mix(in srgb, var(--accent, #0e7490) 30%, var(--surface2))', fontWeight: 700 }
const MATCH = { background: 'color-mix(in srgb, var(--success) 35%, var(--surface2))' }

// Recorded subtree sums as chips. The current node is highlighted, and sums equal to the half are green.
function SumChips({ frame, run }) {
  if (!frame.sums || !frame.sums.length) return <p>No subtree sums are recorded yet.</p>
  return <div role="img" aria-label="Recorded subtree sums" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.sums.map(({ id, total }) => {
      const isCurrent = frame.node === id
      const isMatch = frame.target !== null && total === frame.target && id !== run?.root?.id
      return <div key={id} style={{ ...CHIP_BASE, ...(isMatch ? MATCH : {}), ...(isCurrent ? CURRENT : {}) }}>
        <div>{total}</div>
        <small style={{ display: 'block', color: 'var(--text-muted)' }}>{valueOf(run?.root, id)}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? (run && Array.isArray(run.frames) ? run.frames.at(-1) : null)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  return <>
    <p>Whole tree sum: <strong>{frame.sum ?? 'not yet'}</strong>{frame.target !== null && frame.target !== undefined ? <> · half: <strong>{frame.target}</strong></> : null}</p>
    <SumChips frame={frame} run={run} />
    {frame.phase === 'done' && <p role="status">Answer: {String(frame.result)}</p>}
  </>
}
