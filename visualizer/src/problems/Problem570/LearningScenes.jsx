// Guided-story scenes for Problem 570. Every beat is one real frame of the trace from buildTrace().
// The pictures and narration read the frame fields, so nothing here is invented from the statement.

const TITLES = {
  init: 'Index the rows by id',
  scan: 'Read the next employee',
  join: 'Try the JOIN',
  group: 'Add to the manager group',
  having_pass: 'HAVING keeps this manager',
  having_fail: 'HAVING drops this manager',
  done: 'Return the result',
}

function narrationFor(frame, run) {
  const rows = run.input
  const nameOf = id => rows.find(row => row.id === id)?.name ?? `id ${id}`
  switch (frame.phase) {
    case 'init':
      return `Before the loop, every one of the ${rows.length} rows is stored under its id. That lets a managerId find its manager in one lookup.`
    case 'scan':
      return `Take row ${frame.rowIndex + 1}, ${frame.rowName}. Its managerId is ${frame.managerId === null ? 'NULL' : frame.managerId}, and the JOIN will try to match it against an employee id.`
    case 'join':
      return frame.joined
        ? `The managerId matches an employee, ${nameOf(frame.managerId)}, so the JOIN keeps ${frame.rowName}.`
        : `Nothing matches this managerId, so the JOIN drops ${frame.rowName} and the loop moves on.`
    case 'group':
      return `${frame.rowName} is added under ${nameOf(frame.managerId)}. That group now counts ${frame.groups.find(g => g.managerId === frame.managerId)?.count ?? 0} direct report(s).`
    case 'having_pass':
    case 'having_fail': {
      const group = frame.groups.find(g => g.managerId === frame.managerId)
      const count = group?.count ?? 0
      return frame.phase === 'having_pass'
        ? `${group?.name ?? nameOf(frame.managerId)} has ${count} direct reports, which meets the threshold of 5. The name stays in the output.`
        : `${group?.name ?? nameOf(frame.managerId)} has ${count} direct report(s), below the threshold of 5. The group is removed.`
    }
    case 'done':
      return frame.output.length
        ? `Every group has been checked. The answer is ${frame.output.join(', ')}.`
        : 'Every group has been checked, and none reaches five direct reports, so the answer is empty.'
    default:
      return frame.why ?? frame.message ?? ''
  }
}

// Beats for the story: one per trace frame, in trace order.
export function getLearningSteps({ scene, run } = {}) {
  void scene
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map((frame, index) => ({
    title: `${index + 1}. ${TITLES[frame.phase] ?? frame.phase}`,
    narration: narrationFor(frame, run),
    frame,
  }))
}

// Picture for one beat: the employee row being read, the group counts, and the HAVING bar.
export default function LearningScenes({ beat, run }) {
  const frame = beat?.frame
  if (!run || !frame) return <p role="status">Press Play to begin.</p>
  const groups = frame.groups ?? []
  const nameOf = id => run.input.find(row => row.id === id)?.name ?? `id ${id}`
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div role="img" aria-label="Employee rows" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {run.input.map((row, index) => {
          const current = index === frame.rowIndex
          const dropped = current && frame.joined === false
          return (
            <div key={row.id} style={{
              minWidth: 92, padding: '4px 8px', fontFamily: 'monospace', fontSize: 12, boxSizing: 'border-box',
              color: 'var(--text)', border: current ? '2px solid var(--accent, #38bdf8)' : '1px solid var(--border)',
              background: dropped ? 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))' : current ? 'rgba(56,189,248,0.18)' : 'var(--surface)',
            }}>
              <div>{row.name} (id {row.id})</div>
              <small style={{ color: 'var(--text-muted)' }}>manager {row.managerId === null ? 'NULL' : row.managerId}</small>
            </div>
          )
        })}
      </div>
      {groups.length > 0 && (
        <div aria-label="Group counts" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {groups.map(group => {
            const passed = group.count >= 5
            const decided = frame.phase === 'having_pass' || frame.phase === 'having_fail' || frame.phase === 'done'
            return (
              <div key={group.managerId} style={{ display: 'grid', gridTemplateColumns: '140px 1fr 48px', gap: 8, alignItems: 'center', fontSize: 13 }}>
                <span>{group.name} <span style={{ color: 'var(--text-muted)' }}>({nameOf(group.managerId)})</span></span>
                <div style={{ height: 10, borderRadius: 5, background: 'var(--surface2)', overflow: 'hidden' }} aria-hidden="true">
                  <div style={{ width: `${Math.min(group.count / 5, 1) * 100}%`, height: '100%', background: decided ? (passed ? '#22c55e' : '#f87171') : '#38bdf8' }} />
                </div>
                <span style={{ fontFamily: 'monospace' }}>{group.count}/5</span>
              </div>
            )
          })}
        </div>
      )}
      {frame.phase === 'done' && <p role="status"><strong>Output:</strong> {frame.output.length ? frame.output.join(', ') : 'none'}</p>}
      <p>{beat.narration}</p>
    </div>
  )
}
