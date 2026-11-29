// Unique scene for Problem 560: the array with the current position, the running prefix sum,
// and the prefix-sum frequency map with the looked-up key highlighted. It reads only the frame it is given.
export default function SubarraySumKScene({ run, step }) {
  const { nums, k } = run.input
  const current = step.index
  const lookingUp = step.phase === 'check'
  return <div className="ss-scene">
    <section aria-label="Array">
      <h4>Array (k = {k})</h4>
      <div className="ss-row">
        {nums.map((value, position) => {
          const state = position === current ? ' ss-cell--active' : position < current ? ' ss-cell--past' : ''
          return <span key={position} className={`ss-cell${state}`}>
            <b>{value}</b><small>{position}</small>
          </span>
        })}
      </div>
    </section>
    <section aria-label="Prefix sum">
      <h4>Running prefix sum: <strong>{step.prefix}</strong></h4>
      {step.index >= 0 && step.phase !== 'done' && <span className="ss-line">
        {lookingUp ? `Need ${step.prefix} − ${k} = ${step.need}` : step.phase === 'store' ? `Store ${step.prefix}` : `Add ${step.value}`}
      </span>}
    </section>
    <section aria-label="Prefix frequency map">
      <h4>Prefix sum → times seen</h4>
      <div className="ss-row">
        {step.seen.map(([key, freq]) => {
          const isNeed = lookingUp && key === step.need
          return <span key={key} className={`ss-freq${isNeed ? ' ss-freq--need' : ''}`}>
            <b>{key}</b> ×{freq}
          </span>
        })}
      </div>
    </section>
    {lookingUp && step.found > 0 && <div className="ss-found" role="status">+{step.found} subarray(s) end here; total = {step.count}</div>}
    <div className="ss-total">Count so far: <strong>{step.count}</strong></div>
    <style>{`
      .ss-scene{display:flex;flex-direction:column;gap:12px}
      .ss-scene h4{margin:0 0 6px;font-size:12px}
      .ss-row{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .ss-cell{display:flex;flex-direction:column;align-items:center;min-width:40px;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-family:monospace}
      .ss-cell b{font-size:13px;color:var(--text)}
      .ss-cell small{font-size:9px;color:var(--text-muted)}
      .ss-cell--past{opacity:.55}
      .ss-cell--active{border:2px solid #22c55e;background:#dcfce7;color:#0f172a;}
      .ss-cell--active b{color:#111827}
      .ss-freq{padding:4px 8px;border:1px solid #38bdf8;border-radius:4px;font-family:monospace;font-size:12px;background:#e0f2fe;color:#0c4a6e}
      .ss-freq--need{border:2px solid #f59e0b;background:#fef3c7;color:#111827;font-weight:700}
      .ss-line{font-family:monospace;font-size:12px;color:var(--text)}
      .ss-found{padding:8px;border-radius:4px;background:#dcfce7;color:#15803d;font-weight:700;font-size:13px}
      .ss-total{font-size:13px;color:var(--text)}
    `}</style>
  </div>
}
