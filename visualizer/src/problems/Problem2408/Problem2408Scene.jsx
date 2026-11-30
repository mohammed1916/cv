// The table grid: each row shows its id and cells. Deleted rows are struck through and dimmed. The row named by the current
// select is outlined, and the chosen cell is highlighted.
export default function Problem2408Scene({ run, step }) {
  if (!run || !step) {
    return <section aria-label="Table"><p>Press Play to run each operation on the table.</p></section>
  }
  const headers = Array.from({ length: step.columns }, (_, i) => `column ${i + 1}`)
  const selected = step.selected
  return (
    <section aria-label="Table of rows" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr><th style={{ padding: '4px 10px', textAlign: 'left' }}>id</th>{headers.map(h => <th key={h} style={{ padding: '4px 10px', textAlign: 'left' }}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {step.rows.length === 0 && <tr><td colSpan={step.columns + 1} style={{ padding: '6px 10px' }}>No rows yet.</td></tr>}
          {step.rows.map(row => {
            const isSelected = selected && selected[0] === row.id
            return (
              <tr key={row.id} style={{ opacity: row.deleted ? 0.45 : 1, outline: isSelected ? '2px solid #f59e0b' : 'none' }}>
                <td style={{ padding: '4px 10px', fontWeight: 700 }}>{row.id}</td>
                {row.cells.map((cell, j) => {
                  const hit = isSelected && selected[1] === j + 1
                  return <td key={j} style={{ padding: '4px 10px', background: hit ? '#fde68a' : 'transparent', textDecoration: row.deleted ? 'line-through' : 'none' }}>{cell}</td>
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
      <div style={{ fontSize: 13 }}>Output: <strong>{step.output === null || step.output === undefined ? '-' : step.output === '' ? '(empty)' : String(step.output)}</strong></div>
    </section>
  )
}
