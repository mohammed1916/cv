// Unique scene for Problem 448: the array as marks (negative = seen), the current value's target
// position, and the missing numbers collected so far. It reads only the frame it is given.
export default function DisappearedScene({ run, step }) {
  const original = run.input
  const cells = step.cells
  const collecting = step.phase === 'collect' || step.phase === 'done'
  return <div className="dn-scene">
    <section aria-label="Marked array">
      <h4>Array: a negative cell means its position was marked by a seen value</h4>
      <div className="dn-row">
        {cells.map((cell, index) => {
          const isSource = !collecting && index === step.k
          const isTarget = !collecting && index === step.t
          const isCollect = collecting && index === step.k
          const marked = cell < 0
          const cls = [
            'dn-cell',
            marked ? 'dn-cell--marked' : 'dn-cell--open',
            isSource ? 'dn-cell--source' : '',
            isTarget ? 'dn-cell--target' : '',
            isCollect && !marked ? 'dn-cell--missing' : '',
          ].join(' ')
          return <div key={index} className={cls}>
            <small>pos {index}</small>
            <strong>{cell}</strong>
            <small>{original[index] !== cell ? `was ${original[index]}` : `=${index + 1}`}</small>
          </div>
        })}
      </div>
      {!collecting && step.v !== null && <p className="dn-note">Current value {step.v} at read position {step.k} → target position {step.t}.</p>}
    </section>
    <section aria-label="Missing numbers collected so far">
      <h4>Missing numbers so far</h4>
      <div className="dn-result">
        {step.result.length === 0 ? <span className="dn-empty">none yet</span>
          : step.result.map(value => <span key={value} className="dn-chip">{value}</span>)}
      </div>
    </section>
    <style>{`
      .dn-scene{display:flex;flex-direction:column;gap:12px}
      .dn-scene h4{margin:0 0 6px;font-size:12px}
      .dn-row{display:flex;gap:6px;flex-wrap:wrap}
      .dn-cell{min-width:52px;padding:6px 4px;border-radius:6px;text-align:center;border:1px solid #d1d5db;display:flex;flex-direction:column;gap:2px}
      .dn-cell strong{font-size:14px}
      .dn-cell small{font-size:10px;color:#6b7280}
      .dn-cell--open{background:#f3f4f6;color:#0f172a;}
      .dn-cell--marked{background:#fee2e2;border-color:#fca5a5;color:#0f172a;}
      .dn-cell--source{outline:2px solid #2563eb}
      .dn-cell--target{border:2px solid #d97706;background:#fef3c7;color:#0f172a;}
      .dn-cell--missing{border:2px solid #16a34a;background:#dcfce7;color:#0f172a;}
      .dn-note{margin:8px 0 0;font-size:12px}
      .dn-result{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .dn-chip{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .dn-empty{font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
