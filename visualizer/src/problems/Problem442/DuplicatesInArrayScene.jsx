// Array view: each cell is a slot. A negative cell is marked seen; the highlighted slot is the one being checked.
export default function DuplicatesInArrayScene({ run, step }) {
  const values = step.values
  const target = step.index
  const current = step.i >= 0 && step.i < values.length ? step.i : null
  return <div className="dia-scene">
    <section aria-label="Array slots">
      <h4>Array slots (negative = seen once)</h4>
      <div className="dia-cells">
        {values.map((value, slot) => {
          const cls = [
            'dia-cell',
            value < 0 ? 'dia-cell--seen' : '',
            slot === target ? 'dia-cell--target' : '',
            slot === current ? 'dia-cell--read' : '',
          ].join(' ')
          return <div key={slot} className={cls}>
            <span className="dia-idx">{slot}</span>
            <strong>{value}</strong>
            <small>{slot === current ? 'read i' : slot === target ? 'target' : ''}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Duplicates found">
      <h4>Duplicates so far ({step.duplicates.length} of {run.result.length})</h4>
      <div className="dia-found">
        {step.duplicates.length === 0 ? <span className="dia-empty">none yet</span>
          : step.duplicates.map((v, index) => <span key={`${index}-${v}`} className={step.phase === 'found' && index === step.duplicates.length - 1 ? 'dia-hit dia-hit--new' : 'dia-hit'}>{v}</span>)}
      </div>
    </section>
    <style>{`
      .dia-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .dia-scene h4{margin:0 0 6px;font-size:12px}
      .dia-cells{display:flex;gap:4px;flex-wrap:wrap}
      .dia-cell{width:44px;display:flex;flex-direction:column;align-items:center;padding:4px 2px;border:2px solid var(--border);border-radius:6px;background:var(--surface)}
      .dia-cell strong{font-size:14px}
      .dia-cell small{min-height:12px;color:var(--text-muted);font-size:10px}
      .dia-idx{color:var(--text-muted);font-size:10px}
      .dia-cell--seen{background:#ecfdf5;border-color:#10b981;color:#0f172a;}
      .dia-cell--target{border-color:#f59e0b;border-style:dashed}
      .dia-cell--read{border-color:#dc2626;background:#fef2f2;color:#0f172a;}
      .dia-found{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .dia-hit{padding:4px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .dia-hit--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .dia-empty{color:var(--text-muted)}
    `}</style>
  </div>
}
