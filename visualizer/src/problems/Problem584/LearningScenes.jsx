// Guided-learning scenes for Problem 584. Every beat is built from a real trace frame
// produced by buildTrace in algorithm.js, so the picture always matches the code step it narrates.

const STATUS_LABEL = { pending: 'Not read yet', current: 'Reading', include: 'Kept', exclude: 'Dropped' }
const STATUS_COLOR = {
  pending: 'var(--surface)',
  current: 'color-mix(in srgb, var(--accent, #22c55e) 25%, var(--surface2))',
  include: 'color-mix(in srgb, var(--success, #16a34a) 25%, var(--surface2))',
  exclude: 'color-mix(in srgb, var(--danger, #c0392b) 18%, var(--surface2))',
}

// Narration for each trace phase. Written for this visual, not copied from the statement.
function narrate(phase, frame, scene) {
  const customers = frame.statuses.length
  switch (phase) {
    case 'init':
      return {
        title: scene.title,
        narration: `The table has ${customers} rows. A single pass will decide each one, so every row is visited exactly once.`,
      }
    case 'check_referee':
      return {
        title: scene.title,
        narration: `Look at the referee_id of the row in focus. That value is the only input the filter needs for this row.`,
      }
    case 'check_value':
      return {
        title: scene.title,
        narration: frame.compare
          ? `Compare the referee with the target. ${frame.compare.verdict}`
          : `The referee is NULL. A NULL never equals or differs from a number in SQL, so the IS NULL clause is what keeps this row.`,
      }
    case 'include':
      return {
        title: scene.title,
        narration: `The filter is true for this row, so its name joins the result. The scan then moves on.`,
      }
    case 'exclude':
      return {
        title: scene.title,
        narration: `The filter is false for this row, because its referee is the target. Nothing is added to the result.`,
      }
    case 'done':
      return {
        title: scene.title,
        narration: `Every row has been tested. The names collected along the way are the answer, in table order.`,
      }
    default:
      return null
  }
}

// Returns one beat per trace frame whose phase matches the scene. Scenes with no matching
// frame return an empty list, so the journey falls back to the scene description.
export function getLearningSteps({ scene, run }) {
  const phase = scene?.phase ?? scene?.id
  if (!run?.frames?.length || !phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => {
      const beat = narrate(phase, frame, scene)
      return beat ? { ...beat, frame } : null
    })
    .filter(Boolean)
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame) return null
  const customers = run?.input?.customers ?? []
  return (
    <div className="fcr-learning" style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
      <p style={{ margin: 0, color: 'var(--text-muted)' }}>
        Keep a row when <code>referee_id IS NULL</code> or <code>referee_id &lt;&gt; {frame.refereeId}</code>.
      </p>
      <table aria-label="Customer table" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '4px 6px' }}>Name</th>
            <th style={{ textAlign: 'left', padding: '4px 6px' }}>Referee ID</th>
            <th style={{ textAlign: 'left', padding: '4px 6px' }}>State</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer, index) => {
            const status = frame.statuses[index]
            return (
              <tr key={customer.id} style={{ background: STATUS_COLOR[status], opacity: status === 'exclude' ? 0.7 : 1 }}>
                <td style={{ padding: '4px 6px' }}>{customer.name}</td>
                <td style={{ padding: '4px 6px', fontFamily: 'monospace' }}>{customer.referee_id === null ? 'NULL' : customer.referee_id}</td>
                <td style={{ padding: '4px 6px', fontWeight: status === 'current' ? 700 : 400 }}>{STATUS_LABEL[status]}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {frame.compare && (
        <div aria-label="Comparison" style={{ fontFamily: 'monospace' }}>
          {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}
        </div>
      )}
      <div aria-label="Result so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {frame.result.length === 0
          ? <span style={{ color: 'var(--text-muted)' }}>No rows kept yet</span>
          : frame.result.map((name, i) => <span key={`${i}-${name}`} style={{ padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 4 }}>{name}</span>)}
      </div>
    </div>
  )
}
