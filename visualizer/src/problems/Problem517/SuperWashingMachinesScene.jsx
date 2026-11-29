// Unique scene for Problem 517: the washing machines, their surplus against the target,
// and the net flow across each boundary (the prefix balance) drawn as arrows.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SuperWashingMachinesScene({ run, step }) {
  const machines = run.input
  const n = machines.length
  const impossible = run.result === -1
  const role = index => {
    if (step.phase === 'done') return 'processed'
    if (index === step.i) return 'current'
    return index < step.i ? 'processed' : 'pending'
  }

  return <div className="wm-scene">
    <section aria-label="Washing machines">
      <h4>Machines (target {step.avg === null || step.avg === undefined ? 'not set yet' : step.avg} each)</h4>
      {impossible && step.phase === 'done' && <p className="wm-warn">The total cannot be split evenly, so the answer is -1.</p>}
      <div className="wm-row">
        {machines.map((count, index) => {
          const kind = role(index)
          return <div key={index} className={`wm-machine wm-machine--${kind}`}>
            <span className="wm-count">{count}</span>
            <small>M{index}</small>
            {step.avg !== null && step.avg !== undefined && <small>{count - step.avg >= 0 ? '+' : ''}{count - step.avg} vs target</small>}
            <em>{kind}</em>
          </div>
        })}
      </div>
    </section>
    {step.avg !== null && step.avg !== undefined && !impossible && <section aria-label="Flow across boundaries">
      <h4>Net flow across each boundary (prefix balance)</h4>
      <div className="wm-flows">
        {Array.from({ length: Math.max(0, n - 1) }).map((_, boundary) => {
          const value = step.balance[boundary]
          const known = value !== undefined
          const direction = !known || value === 0 ? 'none' : value > 0 ? 'right' : 'left'
          return <div key={boundary} className={`wm-flow wm-flow--${direction}${known ? '' : ' wm-flow--unknown'}`}>
            <span>M{boundary} | M{boundary + 1}</span>
            <strong>{known ? (value > 0 ? `→ ${value}` : value < 0 ? `← ${-value}` : '0') : 'not yet'}</strong>
          </div>
        })}
      </div>
    </section>}
    <section aria-label="Operations">
      <h4>ops so far</h4>
      <p className="wm-ops">{step.phase === 'done' ? run.result : step.ops}</p>
      <p className="wm-note">Processed {step.phase === 'done' ? n : Math.max(step.i, 0)} of {n} machines.</p>
    </section>
    <style>{`
      .wm-scene{display:flex;flex-direction:column;gap:12px}
      .wm-scene h4{margin:0 0 6px;font-size:12px}
      .wm-row{display:flex;gap:8px;flex-wrap:wrap}
      .wm-machine{display:flex;flex-direction:column;align-items:center;min-width:64px;padding:8px;border:2px solid var(--border);border-radius:6px;background:var(--surface2);font-size:11px}
      .wm-machine em{font-style:normal;font-size:10px;color:var(--text-muted)}
      .wm-count{font-family:monospace;font-size:20px;font-weight:700}
      .wm-machine--processed{background:#d1fae5;border-color:#6ee7b7;color:#0f172a;}
      .wm-machine--current{background:#a7f3d0;border-color:#10b981;transform:scale(1.08);color:#0f172a;}
      .wm-flows{display:flex;gap:6px;flex-wrap:wrap}
      .wm-flow{display:flex;flex-direction:column;align-items:center;padding:6px 8px;border:1px solid #10b981;border-radius:4px;font-size:11px;background:#ecfdf5;color:#0f172a;}
      .wm-flow--left{border-color:#ef4444;background:#fef2f2;color:#0f172a;}
      .wm-flow--none{background:var(--surface2)}
      .wm-flow--unknown{opacity:.55}
      .wm-flow strong{font-family:monospace;font-size:14px}
      .wm-ops{font-size:24px;font-weight:700;color:#0c865d;margin:0}
      .wm-note{font-size:12px;margin:4px 0 0}
      .wm-warn{color:#b91c1c;font-size:12px;margin:0 0 6px}
    `}</style>
  </div>
}
