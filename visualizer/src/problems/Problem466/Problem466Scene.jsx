// Visual for Count The Repetitions: the s2 pointer, the per-start table, and the running total.
export default function Problem466Scene({ run, step }) {
  const { s1, s2, n1, n2 } = run.input
  const m = s2.length
  const phase = step.phase
  const tableReady = phase !== 'init'
  const computedUpTo = phase === 'table' ? step.start : m - 1
  const activePointer = phase === 'block' || phase === 'done' ? step.from ?? step.j : null
  const activeRow = phase === 'table' ? step.start : activePointer

  return (
    <div className="rep-scene">
      <section aria-label="Target and pointer">
        <h4>Target s2 "{s2}" with pointer</h4>
        <div className="rep-row">
          {[...s2].map((letter, index) => (
            <span key={index}
              className={`rep-cell${index === activeRow ? ' rep-cell--active' : ''}`}>
              <small>{index}</small>{letter}
            </span>
          ))}
        </div>
        <p className="rep-note">s1 "{s1}" is read once per table row (or per copy of s1 in the walk). Copies of s1 available: {n1}.</p>
      </section>

      <section aria-label="Pass table">
        <h4>Pass table: start, completed copies, landing pointer</h4>
        <table className="rep-table">
          <thead><tr><th>start</th><th>completed</th><th>lands at</th></tr></thead>
          <tbody>
            {Array.from({ length: m }, (_, index) => {
              const known = tableReady && index <= computedUpTo
              const current = index === activeRow
              return (
                <tr key={index} className={current ? 'rep-row--active' : ''}>
                  <td>{index}</td>
                  <td>{known ? step.cnt[index] : '–'}</td>
                  <td>{known ? step.nxt[index] : '–'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <section aria-label="Walk totals" className="rep-totals">
        <div><span>Copies of s1 walked</span><strong>{step.block ?? 0} / {n1}</strong></div>
        <div><span>Completed s2 copies</span><strong>{step.total ?? 0}</strong></div>
        <div><span>Divide by n2 = {n2}</span><strong>{phase === 'done' ? step.result : '–'}</strong></div>
      </section>

      <p role="status" className="rep-message">{step.message}</p>

      <style>{`
        .rep-scene{display:flex;flex-direction:column;gap:12px}
        .rep-scene h4{margin:0 0 6px;font-size:12px}
        .rep-row{display:flex;gap:4px;flex-wrap:wrap}
        .rep-cell{display:inline-flex;flex-direction:column;align-items:center;min-width:30px;padding:6px 8px;border:2px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700;background:var(--surface2)}
        .rep-cell small{font-size:10px;font-weight:400;color:var(--text-muted)}
        .rep-cell--active{border-color:#dc2626;background:#fee2e2;color:#991b1b}
        .rep-note{font-size:12px;color:var(--text-muted);margin:6px 0 0}
        .rep-table{border-collapse:collapse;font-size:12px}
        .rep-table th,.rep-table td{border:1px solid var(--border);padding:4px 10px;text-align:center}
        .rep-row--active td{background:#dbeafe;font-weight:700;color:#0f172a;}
        .rep-totals{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
        .rep-totals div{display:flex;flex-direction:column;gap:4px;padding:8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
        .rep-totals strong{font-size:18px;color:#0c865d}
        .rep-message{font-size:12px;margin:0;padding:8px;border-radius:4px;background:var(--surface)}
      `}</style>
    </div>
  )
}
