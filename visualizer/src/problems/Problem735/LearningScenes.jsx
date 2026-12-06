// Scenes for the guided story. Each beat points at a real frame from buildTrace, so the pictures match the solver.

const CURRENT = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'
const DONE = 'color-mix(in srgb, var(--accent, #0891b2) 10%, var(--surface2))'
const GONE = 'color-mix(in srgb, var(--danger, #c0392b) 18%, var(--surface2))'

const arrow = v => (v > 0 ? '→' : '←')
const sizeOf = v => Math.abs(v)

// The beat for one trace frame. Narration is built from the frame's own fields.
function beatFor(frame) {
  const a = frame.value
  const c = frame.compare
  switch (frame.phase) {
    case 'start':
      return { title: 'Nothing is waiting yet', narration: 'We read the asteroids from left to right. Any asteroid heading right is parked on a stack, because it can only be hit by something that arrives later heading left. The stack starts empty.' }
    case 'push':
      return a > 0
        ? { title: `${a} heads right and waits`, narration: `Asteroid ${a} travels right, so nothing already read can catch it. It goes on top of the stack, which now holds ${frame.stack.length} asteroid${frame.stack.length === 1 ? '' : 's'}.` }
        : { title: `${a} slips through`, narration: `Asteroid ${a} travels left, and there is no right-mover on top of the stack to block it. It will never meet anything else, so it is kept as a survivor.` }
    case 'explode':
      return c.op === '<'
        ? { title: `${c.left.value} is destroyed by ${a}`, narration: `The left-mover of size ${c.right.value} hits the top of the stack, a right-mover of size ${c.left.value}. The right-mover is smaller, so it is popped. The left-mover is still flying and must face the next top.` }
        : { title: `${a} is destroyed by ${c.left.value}`, narration: `The left-mover of size ${c.right.value} hits a larger right-mover of size ${c.left.value}. The left-mover breaks apart, the stack is unchanged, and we move to the next asteroid.` }
    case 'both':
      return { title: `${c.left.value} and ${a} cancel`, narration: `Both asteroids have size ${c.left.value}. They destroy each other: the top is popped and the incoming asteroid is not pushed.` }
    case 'done':
      return { title: 'Survivors', narration: frame.result.length ? `Every asteroid has been read. The stack, from bottom to top, lists the survivors in their original order: [${frame.result.join(', ')}].` : 'Every asteroid has been read and nothing survived, so the answer is an empty list.' }
    default:
      return { title: frame.phase, narration: frame.message }
  }
}

// One beat per trace frame: the empty start, every collision and push in order, then the survivors.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) return []
  return frames.map(frame => ({ ...beatFor(frame), frame }))
}

const cell = { minWidth: 46, padding: '4px 6px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 4 }

// The input row: asteroids already read are lightly tinted, the current one is marked.
function InputRow({ input, index, done }) {
  return (
    <div role="img" aria-label="Asteroids in input order with their direction" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {input.map((v, i) => {
        const current = !done && i === index
        return (
          <div key={i} style={{ ...cell, background: current ? CURRENT : i < index || done ? DONE : 'var(--surface)', border: current ? '2px solid var(--text)' : cell.border }}>
            <div>{arrow(v)} {sizeOf(v)}</div>
            <small style={{ display: 'block', color: 'var(--text-muted)' }}>{i}</small>
          </div>
        )
      })}
    </div>
  )
}

// The stack drawn bottom to top as a row; anything popped in this frame is shown struck out after the top.
function Stack({ frame }) {
  const n = frame.stack.length
  const pushed = frame.phase === 'push' ? n - 1 : -1
  const popped = frame.popped ?? []
  return (
    <div role="img" aria-label="Stack of survivors, bottom on the left and top on the right" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'end' }}>
      {n === 0 && popped.length === 0 && <em>empty stack</em>}
      {frame.stack.map((v, i) => (
        <div key={i} style={{ ...cell, background: i === pushed ? CURRENT : 'var(--surface)', border: i === pushed ? '2px solid var(--text)' : cell.border }}>
          <div>{arrow(v)} {sizeOf(v)}</div>
          <small style={{ display: 'block', color: 'var(--text-muted)' }}>{i === n - 1 ? 'top' : i}</small>
        </div>
      ))}
      {popped.map((p, k) => (
        <div key={`p${k}`} style={{ ...cell, background: GONE, borderStyle: 'dashed' }}>
          <div style={{ textDecoration: 'line-through' }}>{arrow(p.value)} {sizeOf(p.value)}</div>
          <small style={{ display: 'block', color: 'var(--text-muted)' }}>{p.name === 'a' ? 'incoming' : 'popped'}</small>
        </div>
      ))}
    </div>
  )
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run?.frames?.length) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  const done = frame.phase === 'done'
  const c = frame.compare
  return (
    <>
      <InputRow input={run.input} index={frame.index} done={done} />
      {c && (
        <p>
          Collision: {c.left.label} <strong>{c.left.value}</strong> {c.op} {c.right.label} <strong>{c.right.value}</strong>. {c.verdict}
        </p>
      )}
      <Stack frame={frame} />
      {done
        ? <p role="status">Survivors: <strong>[{frame.result.join(', ')}]</strong></p>
        : <p>{frame.message} Code line {frame.activeLine}.</p>}
    </>
  )
}
