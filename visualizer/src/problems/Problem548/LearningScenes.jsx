// Scenes for the guided story. Every beat is one real frame of the trace in algorithm.js.
import { phases } from './algorithm'

export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames?.length) return []
  const labels = Object.fromEntries(phases.map(phase => [phase.id, phase.label]))
  return run.frames.map(frame => ({
    title: labels[frame.phase] ?? scene.title,
    narration: [frame.why, frame.message].filter(Boolean).join(' '),
    frame,
  }))
}

const CUT_COLOURS = { i: 'var(--accent, #38bdf8)', j: 'var(--warning, #f59e0b)', k: 'var(--success, #22c55e)' }

// The values as cells. Cut positions are outlined in their colour; the parts between cuts are shaded.
function ValueStrip({ nums, cuts }) {
  return (
    <div role="img" aria-label="Input values with cut positions" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {nums.map((value, index) => {
        const cutLabel = Object.keys(CUT_COLOURS).find(key => cuts?.[key] === index)
        return (
          <div key={index} style={{ minWidth: 40, padding: '4px 6px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: cutLabel ? `2px solid ${CUT_COLOURS[cutLabel]}` : '1px solid var(--border)', background: 'var(--surface)' }}>
            <div>{value}</div>
            <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{cutLabel ?? ''}</small>
          </div>
        )
      })}
    </div>
  )
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!frame) return <p>Enter valid input to see this scene.</p>
  const cuts = frame.cuts ?? {}
  const parts = frame.parts
  return (
    <>
      <ValueStrip nums={frame.nums} cuts={cuts} />
      {cuts.j !== undefined && cuts.j !== null && (
        <p>Middle cut j = <strong>{cuts.j}</strong>{cuts.i !== undefined && cuts.i !== null ? <>, left cut i = <strong>{cuts.i}</strong></> : null}{cuts.k !== undefined && cuts.k !== null ? <>, right cut k = <strong>{cuts.k}</strong></> : null}</p>
      )}
      {frame.pre && <p>Prefix sums: <code>[{frame.pre.join(', ')}]</code></p>}
      {parts && (
        <p role="status">{frame.compare ? frame.compare.verdict : `Parts compared: ${parts.join(' and ')}`}</p>
      )}
      {frame.seen && <p>Remembered left sums: <code>{frame.seen.length ? `{${frame.seen.join(', ')}}` : 'none yet'}</code></p>}
      {frame.result !== null && frame.result !== undefined && <p>Answer so far: <strong>{String(frame.result)}</strong></p>}
      <p>{scene?.title ?? ''}</p>
    </>
  )
}
