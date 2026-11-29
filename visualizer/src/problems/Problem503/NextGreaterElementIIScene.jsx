// Unique scene for Problem 503: circular cells, the monotonic stack and the result row.
// It reads only the frame it is given, so seeking backward needs no history.
export default function NextGreaterElementIIScene({ run, step }) {
  const nums = step.nums
  const stacked = new Set(step.stack)
  const passLabel = step.pass === 2 ? 'wrap-around pass' : step.pass === 1 ? 'first pass' : 'not started'
  return <div className="ngi-scene">
    <section aria-label="Circular array">
      <h4>Array (circular) · {passLabel}</h4>
      <div className="ngi-row">
        {nums.map((value, index) => {
          const classes = ['ngi-cell']
          if (index === step.cursor) classes.push('ngi-cell--cursor')
          if (index === step.resolved) classes.push('ngi-cell--resolved')
          if (stacked.has(index)) classes.push('ngi-cell--stacked')
          return <div key={index} className={classes.join(' ')}>
            <span className="ngi-idx">{index}</span>
            <span className="ngi-val">{value}</span>
            <span className="ngi-tag">{index === step.cursor ? 'current' : stacked.has(index) ? 'waiting' : ''}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Monotonic stack">
      <h4>Monotonic stack (bottom → top)</h4>
      <div className="ngi-row">
        {step.stack.length === 0 ? <span className="ngi-empty">empty</span>
          : step.stack.map((index, position) => <span key={`${position}-${index}`}
            className={`ngi-chip${position === step.stack.length - 1 ? ' ngi-chip--top' : ''}`}>
            [{index}] = {nums[index]}{position === step.stack.length - 1 ? ' top' : ''}
          </span>)}
      </div>
    </section>
    <section aria-label="Result">
      <h4>result[]</h4>
      <div className="ngi-row">
        {step.result.map((value, index) => <div key={index}
          className={`ngi-cell ngi-cell--result${value !== -1 ? ' ngi-cell--filled' : ''}${index === step.resolved ? ' ngi-cell--resolved' : ''}`}>
          <span className="ngi-idx">{index}</span>
          <span className="ngi-val">{value}</span>
        </div>)}
      </div>
    </section>
    <dl className="ngi-stats" aria-label="Loop state">
      <div><dt>i</dt><dd>{step.i ?? '—'}</dd></div>
      <div><dt>index</dt><dd>{step.cursor ?? '—'}</dd></div>
      <div><dt>unresolved</dt><dd>{step.stack.length}</dd></div>
      <div><dt>n</dt><dd>{run.input.length}</dd></div>
    </dl>
    <style>{`
      .ngi-scene{display:flex;flex-direction:column;gap:12px}
      .ngi-scene h4{margin:0 0 6px;font-size:12px}
      .ngi-row{display:flex;gap:6px;flex-wrap:wrap;min-height:40px;align-items:stretch}
      .ngi-cell{display:flex;flex-direction:column;align-items:center;min-width:48px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .ngi-cell--cursor{border:2px solid #0284c7;background:#dbeafe;transform:scale(1.05);color:#0f172a;}
      .ngi-cell--stacked{border-color:#a78bfa}
      .ngi-cell--resolved{border:2px solid #22c55e;background:#dcfce7;color:#0f172a;}
      .ngi-cell--result{border-color:#94a3b8}
      .ngi-cell--filled{background:#f0fdf4;border-color:#86efac;color:#0f172a;}
      .ngi-idx{color:var(--text-muted);font-size:10px}
      .ngi-val{font-family:monospace;font-weight:700}
      .ngi-tag{font-size:10px;color:#6d28d9;min-height:12px}
      .ngi-chip{padding:4px 8px;border:1px solid #a78bfa;border-radius:4px;background:#f5f3ff;font-family:monospace;font-size:12px;color:#0f172a;}
      .ngi-chip--top{border:2px solid #7c3aed;font-weight:700}
      .ngi-empty{color:var(--text-muted);font-size:12px}
      .ngi-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0}
      .ngi-stats div{padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .ngi-stats dt{font-size:11px;color:var(--text-muted)}
      .ngi-stats dd{margin:0;font-family:monospace;font-weight:700}
    `}</style>
  </div>
}
