const LATE_LABELS = ['late run 0', 'late run 1', 'late run 2']

// Unique scene for Problem 552: day strip, the dp table (a = absences, l = trailing lates)
// and the table being built for the next day. Reads only the frame it is given.
function DpGrid({ table, changed, label }) {
  const changedKey = new Set((changed ?? []).map(([a, l]) => `${a}-${l}`))
  return <div className="sar-grid" aria-label={label}>
    <div />
    {LATE_LABELS.map(text => <div key={text} className="sar-head">{text}</div>)}
    {[0, 1].map(a => <div key={`row-${a}`} className="sar-row">
      <div className="sar-rowhead">absences = {a}</div>
      {[0, 1, 2].map(l => {
        const value = table[a][l]
        const isChanged = changedKey.has(`${a}-${l}`)
        return <div key={`${a}-${l}`} className={`sar-cell${value === 0 ? ' sar-cell--zero' : ''}${isChanged ? ' sar-cell--changed' : ''}`}>{value}</div>
      })}
    </div>)}
  </div>
}

export default function StudentAttendanceRecordIIScene({ run, step }) {
  const days = Array.from({ length: run.input }, (_, index) => index + 1)
  return <div className="sar-scene">
    <section aria-label="Days processed">
      <h4>Days ({step.day} of {run.input})</h4>
      <div className="sar-days">
        {days.map(day => <span key={day} className={`sar-day${day === step.day ? ' sar-day--current' : day < step.day ? ' sar-day--past' : ''}`}>{day}</span>)}
      </div>
    </section>
    <section aria-label="Current table">
      <h4>{step.nxt ? 'dp (previous day)' : 'dp'}</h4>
      <DpGrid table={step.dp} changed={step.nxt ? null : step.changed} label="dp table" />
    </section>
    {step.nxt && <section aria-label="Table being built">
      <h4>nxt (being built)</h4>
      <DpGrid table={step.nxt} changed={step.changed} label="nxt table" />
    </section>}
    {step.result !== undefined && <section aria-label="Result" className="sar-result">
      <h4>Rewardable records</h4>
      <strong>{step.result}</strong>
    </section>}
    <style>{`
      .sar-scene{display:flex;flex-direction:column;gap:12px}
      .sar-scene h4{margin:0 0 6px;font-size:12px}
      .sar-days{display:flex;flex-wrap:wrap;gap:4px}
      .sar-day{min-width:26px;padding:3px 5px;border:1px solid var(--border);border-radius:4px;text-align:center;font-size:12px}
      .sar-day--past{background:#e5e7eb;color:#374151}
      .sar-day--current{background:#a78bfa;color:#fff;font-weight:700;border-color:#7c3aed}
      .sar-grid{display:grid;grid-template-columns:110px repeat(3,minmax(0,1fr));gap:4px;font-size:12px}
      .sar-head,.sar-rowhead{font-weight:600;color:var(--text-muted);padding:4px}
      .sar-cell{padding:8px;border:1px solid var(--border);border-radius:4px;text-align:center;font-family:monospace;background:var(--surface)}
      .sar-cell--zero{color:var(--text-muted)}
      .sar-cell--changed{background:#ede9fe;border:2px solid #7c3aed;font-weight:700;color:#0f172a;}
      .sar-result strong{font-size:20px;font-family:monospace}
    `}</style>
  </div>
}
