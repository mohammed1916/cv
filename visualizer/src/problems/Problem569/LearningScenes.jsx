// Guided-story scenes for Problem 569. Every beat is one real frame from buildTrace in algorithm.js,
// so the picture always matches the state the trace recorded at that step.
import { phases } from './algorithm.js'

const PHASE_LABEL = Object.fromEntries(phases.map(phase => [phase.id, phase.label]))

// One beat per trace frame. The narration is the frame's own explanation, which is written in
// independent wording inside algorithm.js (no statement text is copied).
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map((frame, index) => ({
    title: `${index + 1}. ${PHASE_LABEL[frame.phase] ?? frame.phase}`,
    narration: frame.why,
    frame,
  }))
}

const KEPT = 'color-mix(in srgb, var(--success, #16a34a) 35%, var(--surface2, #f3f4f6))'
const CURRENT = 'color-mix(in srgb, var(--accent, #f59e0b) 30%, var(--surface2, #f3f4f6))'

// Shows the frame: each company group with its rn order, the group count and bounds, the row under
// test, and the output collected so far.
function GroupFrame({ frame }) {
  const companies = Object.keys(frame.groups ?? {})
  const current = frame.current
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p><strong>{PHASE_LABEL[frame.phase] ?? frame.phase}</strong> (pseudocode line {frame.activeLine})</p>
    {companies.length === 0 && <p role="status">No rows placed yet.</p>}
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {companies.map(company => {
        const bound = frame.bounds?.[company]
        return <section key={company} aria-label={`Company ${company}`} style={{ border: '1px solid var(--border, #d1d5db)', borderRadius: 8, padding: 8, minWidth: 150 }}>
          <h4 style={{ margin: '0 0 4px', fontSize: 13 }}>{company}{frame.counts?.[company] !== undefined ? ` · cnt ${frame.counts[company]}` : ''}</h4>
          {bound && <p style={{ margin: '0 0 6px', fontSize: 12 }}>keep rn {bound.lo} to {bound.hi}</p>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {frame.groups[company].map(member => {
              const isCurrent = current && current.id === member.id && current.company === company
              const kept = (frame.kept ?? []).some(row => row.id === member.id && row.company === company)
              return <div key={member.id} style={{ display: 'flex', gap: 8, padding: '3px 6px', fontFamily: 'monospace', fontSize: 12, background: isCurrent ? CURRENT : kept ? KEPT : 'var(--surface, #fff)', border: '1px solid var(--border, #e5e7eb)' }}>
                <span>rn {member.rn ?? '·'}</span><span>id {member.id}</span><span>salary {member.salary}</span>
              </div>
            })}
          </div>
        </section>
      })}
    </div>
    {frame.compare && <p role="status">{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <section aria-label="Output so far">
      <h4 style={{ margin: '0 0 4px', fontSize: 13 }}>Kept rows ({(frame.kept ?? []).length})</h4>
      {(frame.kept ?? []).length === 0
        ? <p style={{ margin: 0, fontSize: 12 }}>None kept yet.</p>
        : <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{frame.kept.map(row => <span key={`${row.company}-${row.id}`} style={{ padding: '3px 8px', border: '1px solid var(--success, #16a34a)', borderRadius: 4, fontSize: 12 }}>{row.id} · {row.company} · {row.salary}</span>)}</div>}
    </section>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return <p>Enter valid input to see this scene.</p>
  return <GroupFrame frame={frame} />
}
