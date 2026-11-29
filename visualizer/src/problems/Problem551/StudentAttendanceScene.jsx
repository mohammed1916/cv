// Six-state table (absences used x trailing lates) shown for the current day.
// The source state of the current transition is outlined, its target is highlighted.
const LABELS = { a: ['0 absences', '1 absence'], l: ['0 trailing L', '1 trailing L', '2 trailing L'] }

export default function StudentAttendanceScene({ run, step }) {
  const table = step.phase === 'day' || step.phase === 'present' || step.phase === 'absent' || step.phase === 'late' || step.phase === 'blocked'
    ? step.next ?? step.dp
    : step.dp
  const same = (state, pair) => pair && state[0] === pair[0] && state[1] === pair[1]
  const source = step.source
  const target = step.target

  return (
    <div className="sat-scene">
      <div className="sat-message">{step.message}</div>
      <div className="sat-day">Day <b>{step.day ?? 0}</b> of {run.input}</div>

      <section aria-label="State table">
        <h4>Ways to reach each state (absences, trailing lates)</h4>
        <table className="sat-table">
          <thead>
            <tr>
              <th scope="col">absences \ trailing L</th>
              {LABELS.l.map(label => <th scope="col" key={label}>{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {LABELS.a.map((aLabel, a) => (
              <tr key={aLabel}>
                <th scope="row">{aLabel}</th>
                {[0, 1, 2].map(l => {
                  const isSource = same([a, l], source)
                  const isTarget = same([a, l], target)
                  return (
                    <td key={l} className={`${isSource ? 'sat-source' : ''} ${isTarget ? 'sat-target' : ''}`}>
                      <strong>{table ? table[a][l] : 0}</strong>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <p className="sat-note">
        The record is valid while absences stay at most 1 and the trailing L run stays at most 2.
      </p>
      {step.phase === 'done' && <div className="sat-final">Total valid records: <b>{step.total}</b> (mod 10^9 + 7)</div>}

      <style>{`
        .sat-scene{display:flex;flex-direction:column;gap:12px}
        .sat-scene h4{margin:0 0 6px;font-size:12px}
        .sat-message{font-size:12px;font-weight:600}
        .sat-day{font-size:13px}
        .sat-table{border-collapse:collapse;font-size:13px;width:100%;max-width:520px}
        .sat-table th,.sat-table td{border:1px solid var(--border);padding:8px;text-align:center}
        .sat-table th{font-size:11px;font-weight:600;background:var(--surface2)}
        .sat-table td{background:var(--surface);font-variant-numeric:tabular-nums}
        .sat-source{outline:2px solid #0ea5e9;outline-offset:-2px}
        .sat-target{background:#fde68a!important;color:#0f172a;}
        .sat-note{margin:0;font-size:12px;color:var(--text-muted)}
        .sat-final{padding:8px;border-radius:6px;background:#dcfce7;color:#14532d;font-weight:700;font-size:13px}
      `}</style>
    </div>
  )
}
