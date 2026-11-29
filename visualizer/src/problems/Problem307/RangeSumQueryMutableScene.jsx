// Unique scene for Problem 307: the mutable array above a Fenwick tree. Each tree cell shows
// the range of original indices it covers, so the climb and prefix walk can be followed by eye.
export default function RangeSumQueryMutableScene({ step }) {
  const n = step.values.length
  const lowbit = p => p & -p
  const coverage = p => {
    const low = p - lowbit(p) + 1
    return low === p ? `[${low - 1}]` : `[${low - 1}..${p - 1}]`
  }
  return <div className="rsm-scene">
    <section aria-label="Array values">
      <h4>Array values (index on top)</h4>
      <div className="rsm-row">
        {step.values.map((value, index) => <div key={index}
          className={`rsm-cell${step.activeIndex === index ? ' rsm-cell--active' : ''}`}>
          <small>{index}</small><b>{value}</b>
        </div>)}
      </div>
    </section>
    <section aria-label="Fenwick tree">
      <h4>Fenwick tree (cell p covers the original indices shown)</h4>
      <div className="rsm-row">
        {step.tree.slice(1).map((value, index) => {
          const p = index + 1
          const active = step.activeTree === p
          return <div key={p} className={`rsm-cell rsm-cell--tree${active ? ' rsm-cell--active' : ''}`}>
            <small>p={p}</small><b>{value}</b><em>{coverage(p)}</em>
          </div>
        })}
      </div>
      <p className="rsm-note">Each update climbs with p += lowest set bit. Each prefix walk drops with p -= lowest set bit. Tree cells: {n}.</p>
    </section>
    <section aria-label="Query result">
      <p className="rsm-message">{step.message}</p>
      {step.total !== null && <p className="rsm-total">Running total: <strong>{step.total}</strong></p>}
    </section>
    <section aria-label="Answers so far">
      <h4>Answers so far</h4>
      <div className="rsm-answers">
        {step.results.length === 0 ? <span className="rsm-empty">none yet</span>
          : step.results.map((value, index) => <span key={index}
            className={index === step.results.length - 1 ? 'rsm-answer rsm-answer--new' : 'rsm-answer'}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .rsm-scene{display:flex;flex-direction:column;gap:12px}
      .rsm-scene h4{margin:0 0 6px;font-size:12px}
      .rsm-row{display:flex;flex-wrap:wrap;gap:4px}
      .rsm-cell{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;background:#f8fafc;color:#111827}
      .rsm-cell small{font-size:10px;color:#475569}
      .rsm-cell b{font-size:13px}
      .rsm-cell em{font-style:normal;font-size:9px;color:#475569}
      .rsm-cell--tree{background:#ecfeff;border-color:#06b6d4;color:#0f172a;}
      .rsm-cell--active{background:#fde68a;border-color:#b45309;outline:2px solid #b45309;color:#0f172a;}
      .rsm-note,.rsm-message{font-size:12px;margin:6px 0 0;color:var(--text-muted)}
      .rsm-total{margin:6px 0 0;font-size:13px}
      .rsm-answers{display:flex;gap:4px;flex-wrap:wrap}
      .rsm-answer{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .rsm-answer--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .rsm-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
