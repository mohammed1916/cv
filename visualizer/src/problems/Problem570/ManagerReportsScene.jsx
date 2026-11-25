// Employee table (the report e), the group table with a threshold bar, and the HAVING result.
// This is a procedural view of the SQL steps, not a database engine.

const THRESHOLD = 5

export default function ManagerReportsScene({ run, step }) {
  const rows = run.input
  const current = step?.rowIndex ?? null
  const groups = step?.groups ?? []
  const nameOf = id => rows.find(row => row.id === id)?.name ?? `id ${id}`

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16, height: '100%', overflow: 'auto' }}>
      <section aria-label="Employee rows">
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>Employee (each row is a report e)</div>
        <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
          <thead>
            <tr style={{ textAlign: 'left' }}>
              <th style={{ padding: '4px 8px' }}>id</th><th style={{ padding: '4px 8px' }}>name</th><th style={{ padding: '4px 8px' }}>managerId</th><th style={{ padding: '4px 8px' }}>JOIN</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const isCurrent = index === current
              const joined = isCurrent ? step?.joined : null
              return (
                <tr key={row.id} style={{ background: isCurrent ? 'rgba(56,189,248,0.18)' : 'transparent' }}>
                  <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{row.id}</td>
                  <td style={{ padding: '4px 8px' }}>{row.name}</td>
                  <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{row.managerId === null ? 'NULL' : row.managerId}</td>
                  <td style={{ padding: '4px 8px' }}>
                    {joined === null ? '' : joined ? 'joins manager' : 'dropped'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <section aria-label="Groups">
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>
          GROUP BY manager, HAVING COUNT(*) &gt;= {THRESHOLD}
        </div>
        {groups.length === 0 && <div style={{ fontSize: 13 }}>No groups yet.</div>}
        {groups.map(group => {
          const width = Math.min(group.count / THRESHOLD, 1) * 100
          const passed = group.count >= THRESHOLD
          const decided = step?.phase === 'having_pass' || step?.phase === 'having_fail' || step?.phase === 'done'
          return (
            <div key={group.managerId} style={{ display: 'grid', gridTemplateColumns: '140px 1fr 60px', gap: 8, alignItems: 'center', marginBottom: 6 }}>
              <div style={{ fontSize: 13 }}>{group.name} <span style={{ color: 'var(--text-muted)' }}>({nameOf(group.managerId)})</span></div>
              <div style={{ height: 10, borderRadius: 5, background: 'var(--surface2)', overflow: 'hidden' }} aria-hidden="true">
                <div style={{ width: `${width}%`, height: '100%', background: decided ? (passed ? '#22c55e' : '#f87171') : '#38bdf8' }} />
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: 13 }}>{group.count}/{THRESHOLD}</div>
            </div>
          )
        })}
      </section>

      <div style={{ fontSize: 13, padding: 12, borderRadius: 6, background: 'var(--surface2)' }} aria-live="polite">
        {step?.message ?? 'Press Play to begin.'}
      </div>
      {step?.phase === 'done' && (
        <div style={{ padding: 12, borderRadius: 6, border: '2px solid #22c55e', fontWeight: 700 }}>
          Output: {step.output.length ? step.output.join(', ') : 'no rows'}
        </div>
      )}
    </div>
  )
}
