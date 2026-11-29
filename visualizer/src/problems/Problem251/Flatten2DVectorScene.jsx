// Unique scene for Problem 251: the 2D vector as rows, the iterator position, consumed cells,
// the last call and the output so far. It reads only the frame it is given.
export default function Flatten2DVectorScene({ run, step }) {
  const vector = run.input
  const consumed = new Set(step.consumed.map(([r, c]) => `${r},${c}`))
  const exhausted = step.row >= vector.length
  return <div className="f2v-scene">
    <section aria-label="Vector rows">
      <h4>Rows (position: row {exhausted ? vector.length : step.row}, column {step.col})</h4>
      {vector.length === 0 ? <p className="f2v-muted">No rows.</p> : vector.map((row, r) => {
        const isCurrentRow = r === step.row && !exhausted
        const skipped = r < step.row
        return <div key={r} className={`f2v-row${isCurrentRow ? ' f2v-row--current' : ''}`}>
          <span className="f2v-label">row {r}</span>
          {row.length === 0
            ? <span className="f2v-empty">empty{skipped ? ' (skipped)' : ''}</span>
            : row.map((value, c) => {
              const key = `${r},${c}`
              const isNext = isCurrentRow && c === step.col
              const read = consumed.has(key)
              const lastRead = step.lastRead && step.lastRead[0] === r && step.lastRead[1] === c
              return <span key={c} className={`f2v-cell${read ? ' f2v-cell--read' : ''}${isNext ? ' f2v-cell--next' : ''}${lastRead ? ' f2v-cell--last' : ''}`}>{value}</span>
            })}
        </div>
      })}
    </section>
    <section aria-label="Iterator output">
      <h4>Returned so far</h4>
      <div className="f2v-output">{step.output.length === 0 ? <span className="f2v-muted">nothing yet</span> : step.output.map((value, i) => <span key={i} className="f2v-out">{value}</span>)}</div>
    </section>
    <p className="f2v-call">Last call: <strong>{step.lastCall ?? 'none yet'}</strong></p>
    <p className="f2v-legend">Blue outline: the value next() would return. Grey: already returned. Amber: returned by the latest next().</p>
    <style>{`
      .f2v-scene{display:flex;flex-direction:column;gap:12px}
      .f2v-scene h4{margin:0 0 6px;font-size:12px}
      .f2v-muted,.f2v-legend{color:var(--text-muted);font-size:12px;margin:0}
      .f2v-row{display:flex;gap:4px;align-items:center;flex-wrap:wrap;padding:4px;border-radius:6px;margin-bottom:4px;border:1px solid transparent}
      .f2v-row--current{border-color:#ec4899;background:#fdf2f8;color:#0f172a;}
      .f2v-label{width:52px;font-size:11px;color:var(--text-muted)}
      .f2v-empty{font-size:11px;color:var(--text-muted);font-style:italic}
      .f2v-cell{min-width:30px;padding:5px 7px;text-align:center;border:1px solid var(--border);border-radius:4px;background:#f9fafb;color:#111827;font-weight:600}
      .f2v-cell--read{background:#e5e7eb;color:#6b7280}
      .f2v-cell--next{outline:2px solid #2563eb;outline-offset:1px}
      .f2v-cell--last{background:#fde68a;color:#111827}
      .f2v-output{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .f2v-out{padding:4px 8px;border:1px solid #f9a8d4;border-radius:4px;background:#fce7f3;color:#9d174d;font-weight:700}
      .f2v-call{margin:0;font-size:13px}
    `}</style>
  </div>
}
