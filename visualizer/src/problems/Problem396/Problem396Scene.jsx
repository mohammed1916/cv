// Unique scene for Problem 396: the current rotation as a row with index multipliers,
// the value that moved to the front, and the running F values. It reads only the frame it is given.
export default function Problem396Scene({ run, step }) {
  const original = run.input
  return <div className="rf-scene">
    <section aria-label="Original array">
      <h4>nums (original positions)</h4>
      <div className="rf-row">
        {original.map((value, index) => <div key={index} className={`rf-cell${step.movedIndex === index ? ' rf-cell--moved' : ''}`}>
          <span>{value}</span><small>idx {index}</small>
        </div>)}
      </div>
    </section>
    <section aria-label="Rotated array">
      <h4>Rotation k = {step.k}: index × value</h4>
      <div className="rf-row">
        {(step.rotated ?? original).map((value, index) => <div key={index} className={`rf-cell${index === 0 && step.k > 0 ? ' rf-cell--front' : ''}`}>
          <span>{value}</span><small>{index} × {value} = {index * value}</small>
        </div>)}
      </div>
      {step.moved !== null && <p className="rf-note">Moved to the front: <strong>{step.moved}</strong> (from index {step.movedIndex})</p>}
    </section>
    <section aria-label="Running values">
      <div className="rf-counters">
        <div><span>F(k)</span><strong>{step.f}</strong></div>
        <div><span>Best so far</span><strong>{step.best ?? '-'}</strong></div>
        <div><span>Total sum S</span><strong>{step.total}</strong></div>
      </div>
      <div className="rf-history">
        {step.fs.map((value, index) => <span key={index} className={`rf-f${index === step.k ? ' rf-f--current' : ''}${value === step.best ? ' rf-f--best' : ''}`}>F({index}) = {value}</span>)}
      </div>
    </section>
    <style>{`
      .rf-scene{display:flex;flex-direction:column;gap:12px}
      .rf-scene h4{margin:0 0 6px;font-size:12px}
      .rf-row{display:flex;gap:6px;flex-wrap:wrap}
      .rf-cell{display:flex;flex-direction:column;align-items:center;min-width:56px;padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--surface2);font-size:13px}
      .rf-cell span{font-weight:700;color:#111827;background:#f3f4f6;padding:2px 8px;border-radius:4px}
      .rf-cell small{font-size:10px;color:var(--text-muted);margin-top:4px}
      .rf-cell--moved{border:2px solid #ef4444}
      .rf-cell--front{border:2px solid #0ea5e9}
      .rf-note{font-size:12px;margin:6px 0 0}
      .rf-counters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .rf-counters div{display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:6px;border:1px solid var(--border);font-size:12px}
      .rf-counters strong{font-size:18px}
      .rf-history{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
      .rf-f{padding:4px 8px;border-radius:4px;border:1px solid var(--border);font:12px monospace;background:var(--surface)}
      .rf-f--current{border:2px solid #3b82f6}
      .rf-f--best{background:#dcfce7;color:#0f172a;}
    `}</style>
  </div>
}
