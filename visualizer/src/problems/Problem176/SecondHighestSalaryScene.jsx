// Unique scene for Problem 176: the employee salaries read in order, with the two slots shown as cards.
// Each frame carries the slot values, so seeking backward needs no history.
export default function SecondHighestSalaryScene({ run, step }) {
  const rows = run.input.employees
  const slot = value => (value === null ? 'null' : String(value))
  return <div className="sh-scene">
    <p className="sh-message" role="status">{step.message}</p>
    <div className="sh-slots">
      <div className={`sh-slot${step.phase === 'first' ? ' is-changed' : ''}`} aria-label="Highest distinct salary">
        <span>Highest so far</span><strong>{slot(step.first)}</strong>
      </div>
      <div className={`sh-slot sh-slot--second${step.phase === 'second' || step.phase === 'first' ? ' is-changed' : ''}`} aria-label="Second highest distinct salary">
        <span>Second highest so far</span><strong>{slot(step.second)}</strong>
      </div>
    </div>
    <section aria-label="Employee salaries">
      <h4>Employee salaries (read in order)</h4>
      <div className="sh-rows">
        {rows.map((employee, index) => {
          const read = step.index === index
          const done = step.index !== null && index < step.index
          return <div key={employee.id ?? index} className={`sh-row${read ? ' is-read' : ''}${done ? ' is-done' : ''}`}>
            <span className="sh-id">#{employee.id ?? index + 1}</span>
            <strong>{employee.salary}</strong>
            {read && <em>{step.phase === 'skip' ? 'no change' : step.phase === 'first' ? 'new highest' : step.phase === 'second' ? 'new second' : 'reading'}</em>}
          </div>
        })}
      </div>
    </section>
    <style>{`
      .sh-scene{display:flex;flex-direction:column;gap:10px}
      .sh-scene h4{margin:0 0 6px;font-size:12px}
      .sh-message{margin:0;font-size:13px;font-weight:600}
      .sh-slots{display:grid;grid-template-columns:repeat(2,minmax(160px,1fr));gap:10px}
      .sh-slot{display:flex;flex-direction:column;gap:4px;padding:10px;border:1px solid #6366f1;border-radius:6px;background:#eef2ff;color:#312e81}
      .sh-slot span{font-size:12px}
      .sh-slot strong{font-size:22px}
      .sh-slot--second{border-color:#14b8a6;background:#f0fdfa;color:#134e4a}
      .sh-slot.is-changed{box-shadow:0 0 0 3px #fbbf24}
      .sh-rows{display:flex;flex-wrap:wrap;gap:6px}
      .sh-row{display:flex;gap:6px;align-items:baseline;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface);font-size:12px}
      .sh-row.is-done{opacity:.7}
      .sh-row.is-read{outline:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .sh-id{color:var(--text-muted)}
      .sh-row em{font-style:normal;font-weight:700;color:#92400e}
    `}</style>
  </div>
}
