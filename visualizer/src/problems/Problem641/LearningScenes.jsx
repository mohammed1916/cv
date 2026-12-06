// Guided-story scenes for Design Circular Deque. Every picture is read from the trace frames built by buildTrace.

const CELL = { minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', border: '1px solid var(--border)', color: 'var(--text)' }

function operationLabel(frame) {
  return `${frame.name}${frame.name.startsWith('insert') ? `(${frame.value})` : '()'}`
}

// Plain-words narration for one frame, built from that frame's own slots, head and size.
function narrationFor(frame) {
  if (frame.phase === 'start') return `The ring starts with ${frame.k} empty slots. The head is at 0 and the size is 0.`
  if (frame.phase === 'done') return `All operations are finished. The results list is ready to return.`
  const side = frame.name.includes('Front') || frame.name === 'getFront' ? 'front' : 'back'
  const outcome = frame.returned === false ? 'was refused' : `returned ${String(frame.returned)}`
  return `${operationLabel(frame)} ${outcome}. The head is at ${frame.head} and the size is ${frame.size} of ${frame.k}, so the ${side} end is updated by moving or reading one slot.`
}

// Every frame becomes one beat, in trace order, so the story follows the real run.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames?.length) return []
  return run.frames.map((frame, index) => {
    const title = frame.phase === 'start'
      ? 'Create the ring'
      : frame.phase === 'done'
        ? 'Finish'
        : `Operation ${index} of ${run.input.ops.length}: ${operationLabel(frame)}`
    return { title, narration: narrationFor(frame), frame }
  })
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  const { k, head, size, slots } = frame
  const rear = size ? (head + size - 1) % k : -1
  return <>
    <div role="img" aria-label={`Ring of ${k} slots, head at ${head}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {slots.map((value, i) => {
        const role = size && i === head ? 'front' : i === rear ? 'rear' : ''
        return <div key={i} style={{ ...CELL, background: role ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : 'var(--surface)' }}>
          <div>{value === null ? '·' : value}</div>
          <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{i === head ? 'head' : ''}{i === rear && rear !== head ? 'rear' : ''}</small>
        </div>
      })}
    </div>
    <p role="status">{frame.phase === 'start' || frame.phase === 'done' ? narrationFor(frame) : `${operationLabel(frame)} → ${String(frame.returned)} · size ${size} of ${k}`}</p>
    {frame.compare && <p>{frame.compare.left.label}: <strong>{frame.compare.left.value}</strong> compared with {frame.compare.right.label}: <strong>{frame.compare.right.value}</strong>. {frame.compare.verdict}</p>}
  </>
}
