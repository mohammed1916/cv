// Unique scene for Problem 81: the rotated array with lo, mid and hi pointers,
// the half that is known to be sorted, and the duplicate-shrink state.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SearchRotatedArrayIIScene({ run, step }) {
  const nums = step.nums
  const { lo, hi, mid } = step
  const active = mid >= 0
  const hasWindow = lo <= hi && lo >= 0 && hi < nums.length
  return <div className="sr2-scene">
    <section aria-label="Rotated array">
      <h4>nums (target {step.target})</h4>
      <div className="sr2-row">
        {nums.map((value, index) => {
          const inWindow = hasWindow && index >= lo && index <= hi
          const sortedLeft = active && step.sortedHalf === 'left' && index >= lo && index <= mid
          const sortedRight = active && step.sortedHalf === 'right' && index >= mid && index <= hi
          const classes = ['sr2-cell',
            index === mid ? 'sr2-cell--mid' : '',
            sortedLeft || sortedRight ? 'sr2-cell--sorted' : '',
            step.duplicate && (index === lo || index === hi) ? 'sr2-cell--duplicate' : '',
            step.result === true && index === mid ? 'sr2-cell--found' : '',
            !inWindow && step.result === null ? 'sr2-cell--dim' : '',
            value === step.target ? 'sr2-cell--target' : ''].filter(Boolean).join(' ')
          return <div key={index} className="sr2-column">
            <span className="sr2-ptr">{index === lo ? 'lo' : ''}</span>
            <span className="sr2-ptr sr2-ptr--mid">{index === mid ? 'mid' : ''}</span>
            <span className="sr2-ptr">{index === hi ? 'hi' : ''}</span>
            <div className={classes}>{value}</div>
            <span className="sr2-index">{index}</span>
          </div>
        })}
      </div>
    </section>
    {active && step.sortedHalf && <p className={`sr2-badge sr2-badge--${step.sortedHalf}`}>
      {step.sortedHalf === 'left' ? `Left half [${lo}..${mid}] is sorted` : `Right half [${mid}..${hi}] is sorted`}
    </p>}
    {step.duplicate && <p className="sr2-badge sr2-badge--dup">Duplicates at both ends: shrink lo and hi by one</p>}
    {step.result !== null && <p className={`sr2-result ${step.result ? 'sr2-result--yes' : 'sr2-result--no'}`}>
      Result: {String(step.result)}
    </p>}
    <p className="sr2-message" role="status">{step.message}</p>
    <style>{`
      .sr2-scene{display:flex;flex-direction:column;gap:12px}
      .sr2-scene h4{margin:0 0 6px;font-size:12px}
      .sr2-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
      .sr2-column{display:flex;flex-direction:column;align-items:center;min-width:44px}
      .sr2-ptr{height:14px;font-size:11px;font-weight:700;color:#b45309}
      .sr2-ptr--mid{color:#7c3aed}
      .sr2-cell{width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;border:1px solid var(--border);background:var(--surface2);color:var(--text-main)}
      .sr2-cell--mid{border:3px solid #7c3aed}
      .sr2-cell--sorted{background:#bae6fd;color:#0c4a6e}
      .sr2-cell--duplicate{border:2px dashed #f59e0b}
      .sr2-cell--found{background:#a7f3d0;border:2px solid #059669;color:#0f172a;}
      .sr2-cell--target{outline:2px solid #0891b2;outline-offset:2px}
      .sr2-cell--dim{opacity:.4}
      .sr2-index{font-size:10px;color:var(--text-muted)}
      .sr2-badge{margin:0;padding:6px 10px;border-radius:6px;font-size:12px;font-weight:600}
      .sr2-badge--left{background:#cffafe;color:#155e75}
      .sr2-badge--right{background:#ede9fe;color:#5b21b6}
      .sr2-badge--dup{background:#fef3c7;color:#92400e}
      .sr2-result{margin:0;font-weight:700;font-size:13px}
      .sr2-result--yes{color:#15803d}
      .sr2-result--no{color:#b91c1c}
      .sr2-message{margin:0;padding:8px 10px;border-radius:6px;border:1px solid #0891b2;font-size:12px}
    `}</style>
  </div>
}
