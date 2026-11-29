// Unique scene for Problem 194: the input grid with the current column and row highlighted,
// the cells gathered so far for the current column, and the printed output lines.
export default function TransposeFileScene({ run, step }) {
  const rows = run.input.split('\n').map(line => line.trim()).filter(Boolean).map(line => line.split(/\s+/))
  const cols = rows[0]?.length ?? 0
  return <div className="tf-scene">
    <section aria-label="Input table">
      <h4>Input table{step.col != null ? ` · column ${step.col + 1} picked` : ''}</h4>
      {rows.length === 0 ? <span className="tf-empty">The file is empty.</span> : (
        <table className="tf-grid">
          <tbody>
            {rows.map((row, r) => <tr key={r}>
              {row.map((value, c) => {
                const picked = step.col === c
                const current = picked && step.row === r
                return <td key={c} className={`${picked ? 'tf-col' : ''}${current ? ' tf-cell--current' : ''}`}>{value}</td>
              })}
            </tr>)}
          </tbody>
        </table>
      )}
      <p className="tf-note">{cols} column{cols === 1 ? '' : 's'} become {cols} output line{cols === 1 ? '' : 's'}.</p>
    </section>
    <section aria-label="Cells gathered for this column">
      <h4>Cells for the current column</h4>
      <div className="tf-cells">
        {step.cells.length === 0 ? <span className="tf-empty">none yet</span>
          : step.cells.map((value, index) => <code key={index} className="tf-cell">{value}</code>)}
      </div>
    </section>
    <section aria-label="Printed output">
      <h4>Printed output ({step.printed.length})</h4>
      <div className="tf-output">
        {step.printed.length === 0 ? <span className="tf-empty">nothing printed yet</span>
          : step.printed.map((line, index) => <code key={index} className="tf-printed">{line}</code>)}
      </div>
    </section>
    <style>{`
      .tf-scene{display:flex;flex-direction:column;gap:12px}
      .tf-scene h4{margin:0 0 6px;font-size:12px}
      .tf-grid{border-collapse:collapse;font-size:12px}
      .tf-grid td{border:1px solid var(--border);padding:4px 8px}
      .tf-grid td.tf-col{background:#e0f2fe;color:#0f172a;}
      .tf-grid td.tf-cell--current{background:#fbbf24;font-weight:700;color:#0f172a;}
      .tf-note{font-size:12px;color:var(--text-muted);margin:6px 0 0}
      .tf-cells,.tf-output{display:flex;flex-wrap:wrap;gap:4px;min-height:28px;padding:6px;border-radius:4px;background:var(--surface)}
      .tf-output{flex-direction:column;align-items:flex-start}
      .tf-cell{padding:4px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#dbeafe;color:#1e40af}
      .tf-printed{padding:4px 8px;border:1px solid #22c55e;border-radius:4px;background:#dcfce7;color:#166534}
      .tf-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
