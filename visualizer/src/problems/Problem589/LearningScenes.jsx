// Scenes for the guided story. Pictures are drawn from the same trace frames the walkthrough uses.

const DONE_FILL = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const CURRENT_FILL = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'

// Frames are the real trace from buildTrace: one start frame, one visit frame per node, one done frame.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames ?? []
  if (!frames.length) return []
  const sceneId = typeof scene === 'string' ? scene : scene?.id
  const beats = []
  frames.forEach(frame => {
    if (frame.phase === 'start') {
      beats.push({
        title: 'Start at the root',
        narration: 'The traversal begins with an empty output and a stack that holds only the root. Nothing has been visited yet.',
        frame,
      })
    } else if (frame.phase === 'visit') {
      const value = frame.order[frame.order.length - 1]
      beats.push({
        title: `Visit ${value}`,
        narration: `Pop ${value} from the top of the stack and append it to the output, so the output is [${frame.order.join(', ')}]. Its children are then pushed in reverse, so the first child ends up on top and is visited next.`,
        frame,
      })
    } else if (frame.phase === 'done') {
      beats.push({
        title: 'Traversal complete',
        narration: `The stack is empty, so every node has been output once. The preorder result is [${frame.result.join(', ')}].`,
        frame,
      })
    }
  })
  return sceneId ? beats.map(beat => ({ ...beat, sceneId })) : beats
}

function Node({ value, state }) {
  const fill = state === 'done' ? DONE_FILL : state === 'current' ? CURRENT_FILL : 'var(--surface)'
  return <div style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: fill }}>{value}</div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  const output = frame.order ?? []
  const stack = frame.stack ?? []
  const current = frame.phase === 'visit' ? output[output.length - 1] : null
  return <>
    <div role="img" aria-label="Output so far" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
      <strong style={{ alignSelf: 'center' }}>Output:</strong>
      {output.length
        ? output.map((value, i) => <Node key={i} value={value} state={frame.phase === 'done' ? 'done' : i === output.length - 1 && current !== null ? 'current' : 'done'} />)
        : <span>empty</span>}
    </div>
    <div role="img" aria-label="Stack, top on the right" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
      <strong style={{ alignSelf: 'center' }}>Stack (top right):</strong>
      {stack.length
        ? stack.map((value, i) => <Node key={i} value={value} state="pending" />)
        : <span>empty</span>}
    </div>
    {beat?.narration ? <p role="status">{beat.narration}</p> : null}
  </>
}
