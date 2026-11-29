// Unique scene for Problem 446: the array with the active pair, and one difference map per endpoint.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ArithmeticSlicesIIScene({ run, step }) {
  const nums = run.input
  const i = step.i
  const j = step.j
  return <div className="aps-scene">
    <section aria-label="Input array">
      <h4>Array (indices in brackets)</h4>
      <div className="aps-row">
        {nums.map((value, index) => {
          const cls = index === i ? ' aps-cell--endpoint' : index === j ? ' aps-cell--earlier' : ''
          return <div key={index} className={`aps-cell${cls}`}>
            <strong>{value}</strong><small>[{index}]</small>
          </div>
        })}
      </div>
      {step.d !== null && step.d !== undefined && <p className="aps-equation">
        nums[{i}] − nums[{j}] = {nums[i]} − {nums[j]} = <b>{step.d}</b> &nbsp;·&nbsp; subsequences at j with this difference: <b>{step.cnt}</b>
      </p>}
    </section>
    <section aria-label="Difference maps per endpoint">
      <h4>Difference maps (count of arithmetic subsequences of length ≥ 2 ending here)</h4>
      <div className="aps-maps">
        {step.dp.map((entries, index) => <div key={index} className={`aps-map${index === i ? ' aps-map--active' : ''}`}>
          <span className="aps-map__label">end at [{index}]</span>
          {entries.length === 0 ? <span className="aps-empty">empty</span>
            : entries.map(([diff, count]) => <span key={diff}
                className={`aps-chip${index === i && diff === String(step.d) ? ' aps-chip--hit' : ''}`}>d={diff}: {count}</span>)}
        </div>)}
      </div>
    </section>
    <p className="aps-total" role="status">Answer so far: <b>{step.ans}</b></p>
    <style>{`
      .aps-scene{display:flex;flex-direction:column;gap:12px}
      .aps-scene h4{margin:0 0 6px;font-size:12px}
      .aps-row{display:flex;gap:6px;flex-wrap:wrap}
      .aps-cell{min-width:44px;padding:6px;border:1px solid #d1d5db;border-radius:6px;text-align:center;background:#f3f4f6;color:#374151}
      .aps-cell small{display:block;font-size:10px;color:#6b7280}
      .aps-cell--endpoint{border:2px solid #2563eb;background:#dbeafe;color:#0f172a;}
      .aps-cell--earlier{border:2px solid #d97706;background:#fef3c7;color:#0f172a;}
      .aps-equation{margin:8px 0 0;font-size:12px}
      .aps-maps{display:flex;flex-direction:column;gap:4px}
      .aps-map{display:flex;gap:4px;flex-wrap:wrap;align-items:center;padding:4px 6px;border-radius:4px;background:var(--surface)}
      .aps-map--active{outline:2px solid #2563eb}
      .aps-map__label{font-size:11px;color:var(--text-muted);min-width:72px}
      .aps-chip{padding:2px 6px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-size:12px}
      .aps-chip--hit{border:2px solid #16a34a;font-weight:700}
      .aps-empty{font-size:11px;color:var(--text-muted)}
      .aps-total{margin:0;font-size:13px}
    `}</style>
  </div>
}
