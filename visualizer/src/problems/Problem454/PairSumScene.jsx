// Unique scene for Problem 454: the four arrays with the indices in use, the table of pair sums with
// their multiplicities, and the running total. It reads only the frame it is given.
export default function PairSumScene({ run, step }) {
  const names = ['nums1', 'nums2', 'nums3', 'nums4']
  const active = [step.ia, step.ib, step.ic, step.id]
  const focusSum = step.phase === 'building_map' ? step.sum : step.need
  const rows = [...step.pairs].sort((x, y) => x[0] - y[0])
  return <div className="ps-scene">
    <section aria-label="Four arrays">
      <div className="ps-arrays">
        {run.input.map((array, k) => <div key={names[k]} className="ps-array">
          <span className="ps-name">{names[k]}</span>
          <div className="ps-cells">
            {array.map((value, i) => <span key={i}
              className={`ps-cell${active[k] === i ? ' ps-cell--active' : ''}`}>{value}</span>)}
          </div>
        </div>)}
      </div>
    </section>
    <section aria-label="Pair sum table">
      <h4>Pair sums from nums1 and nums2 ({rows.length} distinct)</h4>
      <div className="ps-table">
        {rows.length === 0 ? <span className="ps-empty">empty</span>
          : rows.map(([sum, count]) => <div key={sum}
            className={`ps-row${sum === focusSum ? ' ps-row--focus' : ''}`}>
            <span>sum {sum}</span><b>{count} pair{count === 1 ? '' : 's'}</b>
          </div>)}
      </div>
      {step.need !== null && <p className="ps-note">Looking up {step.need} for the pair from nums3 and nums4: {step.matched ?? 0} match(es).</p>}
    </section>
    <section aria-label="Count of tuples">
      <h4>Count of index tuples</h4>
      <div className="ps-total"><strong>{step.total}</strong></div>
    </section>
    <style>{`
      .ps-scene{display:flex;flex-direction:column;gap:12px}
      .ps-scene h4{margin:0 0 6px;font-size:12px}
      .ps-arrays{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .ps-array{display:flex;flex-direction:column;gap:4px}
      .ps-name{font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase}
      .ps-cells{display:flex;gap:4px;flex-wrap:wrap}
      .ps-cell{min-width:36px;padding:6px 4px;text-align:center;border:2px solid #818cf8;border-radius:4px;background:#e0e7ff;color:#3730a3;font-family:monospace;font-size:12px;font-weight:700}
      .ps-cell--active{background:#fef08a;border-color:#eab308;color:#713f12}
      .ps-table{display:flex;flex-direction:column;gap:4px;max-height:200px;overflow-y:auto}
      .ps-row{display:flex;justify-content:space-between;padding:6px 10px;border:1px solid #0ea5e9;border-radius:4px;background:#e0f2fe;color:#0c4a6e;font-size:12px}
      .ps-row--focus{background:#fef08a;border-color:#eab308;color:#713f12;font-weight:700}
      .ps-empty{font-size:12px;color:var(--text-muted);font-style:italic}
      .ps-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .ps-total{padding:12px;text-align:center;border:2px solid #22c55e;border-radius:6px;background:#dcfce7;color:#0f172a;}
      .ps-total strong{font-size:28px;color:#15803d}
    `}</style>
  </div>
}
