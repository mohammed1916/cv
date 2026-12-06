// Guided-story scenes for Problem 551. Every beat is one frame from the real trace in algorithm.js,
// so the pictures always match the states the solver actually visits.
import { phases } from './algorithm.js'

const LABELS = { a: ['0 absences', '1 absence'], l: ['0 trailing L', '1 trailing L', '2 trailing L'] }

// Our own one-sentence note for each trace phase. It is added after the frame's own explanation.
const PHASE_NOTE = {
  init: 'Every later table is built from this single starting count.',
  day: 'Each day starts from an empty next-day table, so no count from the previous day is double counted.',
  present: 'Present is the only choice that is never restricted, so it always carries the ways over.',
  absent: 'The absence limit is the only thing that can stop this move, so it is checked before the count is added.',
  late: 'A late only moves the trailing run forward by one, so the run length is the only thing that changes.',
  blocked: 'Skipping this move is what keeps every counted record free of three lates in a row.',
  end_day: 'Once the day is finished, the next-day table becomes the current table for the following day.',
  done: 'The sum of the six states is the count of valid records, reduced modulo 10^9 + 7.',
}

const phaseLabel = id => phases.find(phase => phase.id === id)?.label ?? id

// One beat per trace frame. Frames are used as they come, in order.
export function getLearningSteps({ scene, run } = {}) {
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) return []
  return run.frames.map(frame => ({
    title: `${phaseLabel(frame.phase)}${frame.day ? ` (day ${frame.day})` : ''}`,
    narration: [frame.why, PHASE_NOTE[frame.phase]].filter(Boolean).join(' '),
    frame,
  }))
}

const same = (state, pair) => Boolean(pair) && state[0] === pair[0] && state[1] === pair[1]

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? (run ? 'Nothing to show for this step.' : 'Enter valid input to see this scene.')}</p>

  const table = frame.phase === 'day' || frame.phase === 'present' || frame.phase === 'absent' || frame.phase === 'late' || frame.phase === 'blocked'
    ? frame.next ?? frame.dp
    : frame.dp

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p role="status" style={{ margin: 0, fontWeight: 600 }}>{frame.message}</p>
      <p style={{ margin: 0 }}>Day <strong>{frame.day ?? 0}</strong> of {run?.input}</p>
      <table role="table" aria-label="State table" style={{ borderCollapse: 'collapse', width: '100%', maxWidth: 520, fontSize: 13 }}>
        <thead>
          <tr>
            <th scope="col" style={{ border: '1px solid var(--border)', padding: 6 }}>absences \ trailing L</th>
            {LABELS.l.map(label => <th scope="col" key={label} style={{ border: '1px solid var(--border)', padding: 6 }}>{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {LABELS.a.map((aLabel, a) => (
            <tr key={aLabel}>
              <th scope="row" style={{ border: '1px solid var(--border)', padding: 6 }}>{aLabel}</th>
              {[0, 1, 2].map(l => {
                const isSource = same([a, l], frame.source)
                const isTarget = same([a, l], frame.target)
                return (
                  <td key={l} style={{
                    border: '1px solid var(--border)', padding: 8, textAlign: 'center', fontVariantNumeric: 'tabular-nums',
                    background: isTarget ? '#fde68a' : 'var(--surface)',
                    color: isTarget ? '#0f172a' : 'var(--text)',
                    outline: isSource ? '2px solid #0ea5e9' : 'none', outlineOffset: -2,
                  }}>
                    <strong>{table ? table[a][l] : 0}</strong>
                    {isSource && <small style={{ display: 'block' }}>source</small>}
                    {isTarget && <small style={{ display: 'block' }}>target</small>}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {frame.compare && (
        <p style={{ margin: 0, fontSize: 13 }}>
          {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}
        </p>
      )}
      {frame.phase === 'done' && <p style={{ margin: 0, fontWeight: 700 }}>Total valid records: {frame.total} (mod 10^9 + 7)</p>}
    </div>
  )
}
