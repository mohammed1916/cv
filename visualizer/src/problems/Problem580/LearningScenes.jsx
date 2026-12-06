// Guided-story scenes for Problem 580. Every picture and narration line is drawn from the real trace frames in algorithm.js.
const ROW_OF_PHASE = {
  init: 'Start',
  grouping: 'Group row',
  counting: 'Count groups',
  done: 'Complete',
}

const CURRENT = 'color-mix(in srgb, var(--accent, #f87171) 30%, var(--surface2))'

// Narration is written from the frame fields (row, department, counts), so it always matches the trace.
function narrationFor(frame) {
  if (frame.phase === 'init') {
    return `Before reading any row, the query has no groups. ${frame.why}`
  }
  if (frame.phase === 'grouping') {
    const name = frame.currentRow?.student_name ?? 'this student'
    const department = frame.currentRow?.department_id
    const after = frame.groups.find(group => group.department_id === department)?.count ?? 0
    return `Row ${frame.rowIndex + 1} belongs to ${name}, in department ${department}. After counting it, that department's group holds ${after}. ${frame.why}`
  }
  if (frame.phase === 'counting') {
    const total = frame.groups.reduce((sum, group) => sum + group.count, 0)
    return `Every row has been read, and the groups together hold ${total} students across ${frame.groups.length} departments. ${frame.why}`
  }
  return `The final result has one row for each department, sorted by department. ${frame.why}`
}

// One beat per trace frame in the scene's phase. Returns [] when there is no run to draw from.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const phase = Object.keys(ROW_OF_PHASE).find(id => id === scene.id)
  if (!phase) return [{ title: scene.title ?? 'Scene', narration: `${scene.title ?? 'This scene'} explains one part of grouping the student rows.` }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) {
    return [{ title: scene.title ?? ROW_OF_PHASE[phase], narration: 'This input has no rows, so this step has nothing to group. The query returns an empty result.' }]
  }
  return frames.map(frame => ({
    title: scene.title ?? ROW_OF_PHASE[phase],
    narration: narrationFor(frame),
    frame,
  }))
}

function GroupTable({ groups, highlight }) {
  if (!groups.length) return <p>No department has a group yet.</p>
  return (
    <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead>
        <tr><th style={{ padding: '4px 10px', textAlign: 'left' }}>department_id</th><th style={{ padding: '4px 10px', textAlign: 'right' }}>count</th></tr>
      </thead>
      <tbody>
        {groups.map(group => (
          <tr key={group.department_id} style={{ background: group.department_id === highlight ? CURRENT : 'transparent' }}>
            <td style={{ padding: '4px 10px' }}>{group.department_id}</td>
            <td style={{ padding: '4px 10px', textAlign: 'right' }}>{group.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = sceneRun
  const frame = beat?.frame
  if (!run && !frame) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const highlight = frame.currentRow?.department_id ?? null
  return (
    <>
      {frame.currentRow && (
        <p>Current row: <strong>{frame.currentRow.student_name}</strong>, department <strong>{frame.currentRow.department_id}</strong></p>
      )}
      <GroupTable groups={frame.groups} highlight={highlight} />
      {frame.result && <p role="status">Result rows: {frame.result.length}</p>}
      <p role="status">{beat.narration}</p>
    </>
  )
}
