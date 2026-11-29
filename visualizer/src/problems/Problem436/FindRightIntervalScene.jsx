// Unique scene for Problem 436: starts sorted on a strip, the live binary-search window,
// the current end being queried, and the interval-to-answer table.
export default function FindRightIntervalScene({ run, step }) {
  const intervals = run.input
  const sorted = step.order.length > 0
  const inWindow = position => step.low !== null && position >= step.low && position <= step.high
  return <div className="fri-scene">
    <section aria-label="Sorted starts">
      <h4>Sorted starts (binary search runs here)</h4>
      {sorted ? <div className="fri-strip">
        {step.starts.map((value, position) => {
          const cls = [
            'fri-cell',
            inWindow(position) ? 'fri-cell--window' : '',
            step.mid === position ? 'fri-cell--mid' : '',
            step.best === position ? 'fri-cell--best' : '',
          ].join(' ')
          return <div key={position} className={cls}>
            <small>pos {position}</small>
            <strong>{value}</strong>
            <small>interval {step.order[position]}</small>
          </div>
        })}
      </div> : <p className="fri-empty">Starts are not sorted yet.</p>}
      {step.low !== null && step.high !== null && step.high >= step.low
        ? <p className="fri-note">Window: low {step.low}, high {step.high}{step.mid !== null ? `, mid ${step.mid}` : ''}</p> : null}
    </section>
    <section aria-label="Current query">
      <h4>Query</h4>
      <p className="fri-note">{step.i !== null ? `Interval ${step.i} [${intervals[step.i][0]}, ${step.end}]: find the smallest start >= ${step.end}.` : 'Waiting for the first interval.'}</p>
    </section>
    <section aria-label="Answers">
      <h4>Answers ({step.result.filter(v => v !== -1).length} of {intervals.length} found)</h4>
      <table className="fri-table">
        <thead><tr><th>Interval</th><th>Answer</th></tr></thead>
        <tbody>
          {intervals.map(([start, end], index) => {
            const answered = step.result[index] !== -1
            const current = step.i === index
            return <tr key={index} className={current ? 'fri-row--current' : ''}>
              <td>{index}: [{start}, {end}]</td>
              <td className={answered ? 'fri-answer' : 'fri-answer fri-answer--none'}>{answered ? step.result[index] : '-1 (none)'}</td>
            </tr>
          })}
        </tbody>
      </table>
    </section>
    <style>{`
      .fri-scene{display:flex;flex-direction:column;gap:12px}
      .fri-scene h4{margin:0 0 6px;font-size:12px}
      .fri-strip{display:flex;gap:4px;flex-wrap:wrap}
      .fri-cell{min-width:58px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface);display:flex;flex-direction:column;gap:2px}
      .fri-cell strong{font-size:13px}
      .fri-cell small{font-size:10px;color:var(--text-muted)}
      .fri-cell--window{background:#e0f2fe;color:#0f172a;}
      .fri-cell--mid{border:2px solid #0284c7}
      .fri-cell--best{background:#bbf7d0;color:#0f172a;}
      .fri-note,.fri-empty{margin:4px 0;font-size:12px}
      .fri-table{width:100%;border-collapse:collapse;font-size:12px}
      .fri-table th,.fri-table td{border-bottom:1px solid var(--border);padding:4px 6px;text-align:left}
      .fri-row--current{background:#fef9c3;color:#0f172a;}
      .fri-answer{font-weight:700;color:#15803d}
      .fri-answer--none{color:#b91c1c}
    `}</style>
  </div>
}
