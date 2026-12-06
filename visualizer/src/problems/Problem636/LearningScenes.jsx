// Scenes for the guided story. Every beat is one real trace frame from buildTrace in algorithm.js.

const CHARGED = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'

export function getLearningSteps({ scene, run } = {}) {
  if (!scene || !run?.frames?.length) return []
  return run.frames.map((frame, index) => ({
    title: beatTitle(frame, index, run.frames.length),
    narration: frame.why,
    frame,
  }))
}

function beatTitle(frame, index, total) {
  if (index === 0) return 'Start: empty stack'
  if (frame.phase === 'done') return 'Complete: totals are final'
  if (index === total - 1) return 'Last step'
  return frame.phase === 'start' ? `Call ${frame.current}` : `Return ${frame.current}`
}

// Shows the call stack (top at the right) and the running exclusive totals for the current frame.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!scene || !run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const totals = frame.result
  return <>
    <div role="img" aria-label="Call stack, top at the right" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
      <span style={{ fontWeight: 700 }}>Stack:</span>
      {frame.stack.length === 0
        ? <span style={{ color: 'var(--text-muted)' }}>empty</span>
        : frame.stack.map((id, i) => <span key={`${id}-${i}`} style={{ padding: '4px 8px', fontFamily: 'monospace', border: '1px solid var(--border)', background: i === frame.stack.length - 1 ? CHARGED : 'var(--surface)', color: 'var(--text)' }}>f{id}</span>)}
    </div>
    <div role="img" aria-label="Exclusive time per function" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
      {totals.map((value, i) => <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: i === frame.current ? CHARGED : 'var(--surface)' }}>
        <div>f{i}</div>
        <strong>{value}</strong>
      </div>)}
    </div>
    <p>{frame.message}</p>
  </>
}
