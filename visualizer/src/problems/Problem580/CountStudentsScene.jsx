// Department grouping view: source rows on the left, one count card per department on the right.
// Reads only the current frame (step) and the parsed run; it owns no input or playback.
export default function CountStudentsScene({ run, step }) {
  const rows = run?.input ?? []
  const groups = step?.groups ?? []
  const current = step?.currentRow ?? null
  const total = groups.reduce((sum, group) => sum + group.count, 0)
  const showTotal = step?.phase === 'counting' || step?.phase === 'done'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 14, height: '100%', overflow: 'auto' }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Student rows (highlighted row is being grouped)</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 180, overflowY: 'auto' }}>
          {rows.map((row, index) => {
            const isCurrent = index === step?.rowIndex
            return (
              <div key={`row-${index}`} style={{
                display: 'flex', justifyContent: 'space-between', padding: '4px 8px', borderRadius: 4,
                border: `2px solid ${isCurrent ? '#f87171' : 'var(--text-muted)'}`,
                background: isCurrent ? '#fee2e2' : 'var(--surface2)', fontFamily: 'monospace', fontSize: 12,
              }}>
                <span>{row.student_name}</span>
                <span>dept {row.department_id}</span>
              </div>
            )
          })}
          {rows.length === 0 && <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>No student rows.</div>}
        </div>
      </div>

      {current && (
        <div style={{ padding: 10, borderRadius: 6, border: '2px solid #f87171', background: 'var(--surface2)' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#b91c1c' }}>Current student</div>
          <div style={{ fontFamily: 'monospace', fontWeight: 600 }}>{current.student_name}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Department {current.department_id}</div>
        </div>
      )}

      <div>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Department groups ({groups.length})</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {groups.map(group => {
            const active = current && current.department_id === group.department_id
            return (
              <div key={`group-${group.department_id}`} style={{
                minWidth: 110, padding: '8px 10px', borderRadius: 6, border: `2px solid ${active ? '#f87171' : '#22c55e'}`,
                background: 'var(--surface2)',
              }}>
                <div style={{ fontSize: 12 }}>Department {group.department_id}</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#178740' }}>{group.count}</div>
              </div>
            )
          })}
          {groups.length === 0 && <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>No groups yet.</div>}
        </div>
      </div>

      {showTotal && (
        <div style={{ padding: 12, borderRadius: 6, border: '2px solid #22c55e', textAlign: 'center', background: 'var(--surface2)' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total students across groups</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#178740' }}>{total}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Across {groups.length} department{groups.length === 1 ? '' : 's'}</div>
        </div>
      )}
    </div>
  )
}
