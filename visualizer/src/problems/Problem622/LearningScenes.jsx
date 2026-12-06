// Guided-story scenes for 622. Every picture is drawn from a frame of the real trace in algorithm.js.

const FILLED = 'color-mix(in srgb, var(--success) 30%, var(--surface2))'
const HEAD = 'color-mix(in srgb, var(--accent, #0e7490) 30%, var(--surface2))'

const PHASE_TITLE = {
  start: 'Empty ring',
  write: 'Write at the tail',
  read: 'Advance the head',
  query: 'Answer a query',
  done: 'Story complete',
}

const PHASE_NARRATION = {
  start: 'Start with a ring of empty slots. The head sits at slot 0 and the size is 0, so there is no front and no rear yet.',
  write: 'An enQueue writes into the first free slot after the stored values. That slot is (head + size) mod k, and the size grows by one when the write succeeds.',
  read: 'A deQueue clears the slot under the head and moves the head one step forward around the ring. The stored values stay where they are.',
  query: 'A query only reads the ring. Front reads the head slot, Rear reads the last stored slot, and the empty and full checks compare the size with 0 or k.',
  done: 'The operations are finished. The recorded answers are the results of the story, in the order the operations ran.',
}

// One beat per trace frame, so each narration matches the state the picture shows.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  return run.frames.map(frame => {
    const base = PHASE_NARRATION[frame.phase] ?? ''
    const title = frame.phase === 'query' && frame.name ? `${frame.name}: ${PHASE_TITLE.query.toLowerCase()}` : PHASE_TITLE[frame.phase] ?? scene.title
    return { title, narration: `${base} ${frame.why ?? ''}`.trim(), frame }
  })
}

// Slots of the ring. The head slot and the rear slot are marked; empty slots show a dot.
function RingSlots({ frame }) {
  const { slots, head, size, k } = frame
  const rear = size ? (head + size - 1) % k : -1
  return <div role="img" aria-label={`Ring of ${k} slots, head at ${head}, size ${size}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {slots.map((value, index) => {
      const stored = value !== null
      const isHead = size > 0 && index === head
      const isRear = index === rear
      return <div key={index} style={{ minWidth: 48, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: isHead ? HEAD : stored ? FILLED : 'var(--surface)' }}>
        <div>{stored ? value : '·'}</div>
        <small style={{ display: 'block', minHeight: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{isHead ? 'head' : ''}{isHead && isRear ? '/' : ''}{isRear ? 'rear' : ''}</small>
        <small style={{ display: 'block', color: 'var(--text-muted)' }}>{index}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return <p>No trace is available for this scene.</p>
  const label = frame.phase === 'start' ? 'Before any operation' : frame.phase === 'done' ? 'After the last operation' : `Operation ${frame.op + 1} of ${run.input.ops.length}: ${frame.name}${frame.name === 'enQueue' ? `(${frame.value})` : '()'}`
  return <>
    <p><strong>{label}</strong></p>
    <RingSlots frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
    {frame.returned !== undefined && <p>Returned: <code>{String(frame.returned)}</code></p>}
    <p>{frame.why}</p>
  </>
}
