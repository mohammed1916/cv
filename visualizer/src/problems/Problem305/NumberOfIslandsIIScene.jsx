// Unique scene for Problem 305: the land/water grid, the active cell and its neighbour,
// the running island count and the answer list. It reads only the frame it is given.
export default function NumberOfIslandsIIScene({ run, step }) {
  const { m, n, positions } = run.input
  const landSet = new Set(step.land)
  const cellId = ([row, col]) => row * n + col
  const activeId = step.active ? cellId(step.active) : null
  const neighborId = step.neighbor ? cellId(step.neighbor) : null
  const cells = Array.from({ length: m * n }, (_, id) => id)

  return <div className="ni2-scene">
    <section aria-label="Grid">
      <h4>Grid ({m} x {n}, land is filled)</h4>
      <div className="ni2-grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(34px, 1fr))` }}>
        {cells.map(id => {
          const row = Math.floor(id / n)
          const col = id % n
          const land = landSet.has(id)
          const classes = ['ni2-cell', land ? 'ni2-cell--land' : 'ni2-cell--water',
            id === activeId ? 'ni2-cell--active' : '', id === neighborId ? 'ni2-cell--neighbor' : ''].filter(Boolean).join(' ')
          return <div key={id} className={classes} aria-label={`(${row}, ${col}) ${land ? 'land' : 'water'}`}>
            <small>{row},{col}</small>
            <b>{land ? 'land' : 'water'}</b>
          </div>
        })}
      </div>
      <p className="ni2-legend">Yellow: cell being added. Blue: neighbour checked. Labels are shown in text as well as colour.</p>
    </section>
    <section aria-label="Island count">
      <h4>Islands now: <strong>{step.count}</strong></h4>
      <p className="ni2-message">{step.operation === null ? step.message : `Operation ${step.operation + 1} of ${positions.length}: ${step.message}`}</p>
    </section>
    <section aria-label="Operations">
      <h4>Operations</h4>
      <div className="ni2-ops">
        {positions.map(([row, col], index) => <span key={index}
          className={`ni2-op${step.operation === index ? ' ni2-op--current' : ''}${index < step.answer.length ? ' ni2-op--done' : ''}`}>
          #{index + 1} ({row}, {col})
        </span>)}
      </div>
    </section>
    <section aria-label="Answer so far">
      <h4>Answer so far</h4>
      <div className="ni2-answers">
        {step.answer.length === 0 ? <span className="ni2-empty">none yet</span>
          : step.answer.map((value, index) => <span key={index}
            className={index === step.answer.length - 1 ? 'ni2-answer ni2-answer--new' : 'ni2-answer'}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .ni2-scene{display:flex;flex-direction:column;gap:12px}
      .ni2-scene h4{margin:0 0 6px;font-size:12px}
      .ni2-grid{display:grid;gap:4px}
      .ni2-cell{display:flex;flex-direction:column;align-items:center;padding:4px;border:1px solid var(--border);border-radius:4px;font-size:11px;background:#f8fafc;color:#111827}
      .ni2-cell small{font-size:9px;color:#475569}
      .ni2-cell--land{background:#bbf7d0;border-color:#16a34a;color:#0f172a;}
      .ni2-cell--neighbor{outline:2px solid #0ea5e9}
      .ni2-cell--active{background:#fde68a;border-color:#b45309;font-weight:700;color:#0f172a;}
      .ni2-legend,.ni2-message{font-size:12px;margin:6px 0 0;color:var(--text-muted)}
      .ni2-ops,.ni2-answers{display:flex;gap:4px;flex-wrap:wrap}
      .ni2-op{padding:3px 6px;border:1px solid var(--border);border-radius:4px;font-size:11px}
      .ni2-op--done{background:#f1f5f9;color:#0f172a;}
      .ni2-op--current{background:#fde68a;font-weight:700;color:#0f172a;}
      .ni2-answer{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .ni2-answer--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .ni2-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
