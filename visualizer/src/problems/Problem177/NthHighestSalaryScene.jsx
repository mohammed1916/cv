// Unique scene for Problem 177: the rank board of the n best distinct salaries, the employee salaries
// read so far, and the value that is inserted or dropped in this step. Each frame stores the full board.
export default function NthHighestSalaryScene({ run, step }) {
  const { employees, n } = run.input
  const ranks = Array.from({ length: n }, (_, index) => step.top[index])
  const overflow = step.top.length > n ? step.top[n] : null
  return <div className="nh-scene">
    <p className="nh-message" role="status">{step.message}</p>
    <section aria-label="Rank board">
      <h4>Rank board: top {n} distinct salaries</h4>
      <div className="nh-board">
        {ranks.map((value, index) => <div key={index} className={`nh-rank${index === n - 1 ? ' is-target' : ''}${value === step.salary && step.phase === 'insert' ? ' is-inserted' : ''}`}>
          <span>rank {index + 1}</span><strong>{value === undefined ? '-' : value}</strong>
        </div>)}
      </div>
      {overflow !== null && <p className="nh-overflow" aria-label="Value above the board">{overflow} is one above the board and is trimmed next.</p>}
      {step.dropped !== null && <p className="nh-overflow">Dropped: {step.dropped}</p>}
      {step.phase === 'done' && <p className="nh-answer">Answer: {step.top.length === n ? step.top[n - 1] : 'null'}</p>}
    </section>
    <section aria-label="Employee salaries">
      <h4>Employee salaries (read in order)</h4>
      <div className="nh-rows">
        {employees.map((employee, index) => {
          const read = step.index === index
          const done = step.index !== null && index < step.index
          const status = read ? (step.phase === 'duplicate' ? 'already ranked' : step.phase === 'trim' ? 'inserted, then trimmed' : step.phase === 'insert' ? 'inserted' : 'reading') : ''
          return <div key={employee.id ?? index} className={`nh-row${read ? ' is-read' : ''}${done ? ' is-done' : ''}`}>
            <span className="nh-id">#{employee.id ?? index + 1}</span>
            <strong>{employee.salary}</strong>
            {status && <em>{status}</em>}
          </div>
        })}
      </div>
    </section>
    <style>{`
      .nh-scene{display:flex;flex-direction:column;gap:10px}
      .nh-scene h4{margin:0 0 6px;font-size:12px}
      .nh-message{margin:0;font-size:13px;font-weight:600}
      .nh-board{display:flex;flex-wrap:wrap;gap:6px}
      .nh-rank{display:flex;flex-direction:column;min-width:86px;padding:8px;border:1px solid #14b8a6;border-radius:6px;background:#f0fdfa;color:#134e4a}
      .nh-rank span{font-size:11px}
      .nh-rank strong{font-size:18px}
      .nh-rank.is-target{box-shadow:0 0 0 2px #0d9488}
      .nh-rank.is-inserted{background:#ccfbf1;box-shadow:0 0 0 3px #fbbf24;color:#0f172a;}
      .nh-overflow,.nh-answer{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .nh-answer{font-weight:700;color:#134e4a}
      .nh-rows{display:flex;flex-wrap:wrap;gap:6px}
      .nh-row{display:flex;gap:6px;align-items:baseline;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface);font-size:12px}
      .nh-row.is-done{opacity:.7}
      .nh-row.is-read{outline:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .nh-id{color:var(--text-muted)}
      .nh-row em{font-style:normal;font-weight:700;color:#92400e}
    `}</style>
  </div>
}
