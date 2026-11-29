// Unique scene for Problem 197: the Weather rows in date order, with the current day, the day before
// it (or a visible gap), and the ids collected so far. It reads only the frame it is given.
export default function RisingTemperatureScene({ run, step }) {
  const rows = [...run.input].sort((a, b) => a.recordDate.localeCompare(b.recordDate))
  const indexed = new Set(step.indexed)
  return <div className="rt-scene">
    <section aria-label="Weather by date">
      <h4>Weather rows by date</h4>
      {rows.length === 0 ? <span className="rt-empty">The table is empty.</span> : (
        <ol className="rt-days">
          {rows.map((row, index) => {
            const current = step.w === row.id
            const prior = step.prev === row.id
            const inIndex = indexed.has(row.recordDate)
            return <li key={row.id} className={`rt-day${current ? ' rt-day--current' : ''}${prior ? ' rt-day--prior' : ''}${step.result.includes(row.id) ? ' rt-day--hit' : ''}${inIndex ? '' : ' rt-day--unindexed'}`}>
              <span>{row.recordDate}</span>
              <strong>{row.temperature}°</strong>
              <span className="rt-tag">{current ? (step.yesterday ? `checking vs ${step.yesterday}` : 'current') : prior ? 'previous day' : step.result.includes(row.id) ? 'warmer than previous day' : `id ${row.id}`}</span>
            </li>
          })}
        </ol>
      )}
      {step.yesterday && step.prev == null && step.w != null && <p className="rt-note">No row for {step.yesterday}, so the previous day does not count.</p>}
    </section>
    <section aria-label="Ids in the answer">
      <h4>Answer so far ({step.result.length})</h4>
      <div className="rt-chips">
        {step.result.length === 0 ? <span className="rt-empty">none yet</span>
          : step.result.map(id => <span key={id} className="rt-chip">id {id}</span>)}
      </div>
    </section>
    <style>{`
      .rt-scene{display:flex;flex-direction:column;gap:12px}
      .rt-scene h4{margin:0 0 6px;font-size:12px}
      .rt-days{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .rt-day{display:grid;grid-template-columns:110px 56px 1fr;gap:8px;align-items:center;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .rt-day--unindexed{border-style:dashed;opacity:.8}
      .rt-day--prior{background:#eef2ff;color:#0f172a;}
      .rt-day--current{outline:2px solid #6366f1}
      .rt-day--hit{border-color:#22c55e;background:#f0fdf4;color:#0f172a;}
      .rt-tag{font-size:11px;color:var(--text-muted)}
      .rt-note{font-size:12px;color:var(--text-muted);margin:6px 0 0}
      .rt-chips{display:flex;flex-wrap:wrap;gap:4px}
      .rt-chip{padding:3px 8px;border-radius:999px;border:1px solid #22c55e;background:#dcfce7;color:#166534;font-size:12px}
      .rt-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
