// Unique scene for Problem 154: the array with lo, mid and hi pointers. Positions outside
// the current window are dimmed. An equal-end step is shown as a single shrink of hi.
// It reads only the step it is given.
export default function FindMinimumInRotatedSortedArrayIIScene({ run, step }) {
  const nums = run.input
  const { lo, hi, mid } = step
  const done = step.phase === 'done'
  const pointers = index => [
    index === lo && !done ? 'lo' : null,
    index === mid ? 'mid' : null,
    index === hi && !done ? 'hi' : null,
  ].filter(Boolean)
  const explain = {
    go_right: 'nums[mid] > nums[hi]: discard the left half (lo = mid + 1)',
    go_left: 'nums[mid] < nums[hi]: discard the right half (hi = mid)',
    shrink: 'nums[mid] = nums[hi]: the break may be hidden, so drop only the right end (hi - 1)',
  }
  return <div className="fmr2-scene">
    <div className="fmr2-array" role="list" aria-label="Array window">
      {nums.map((value, index) => {
        const inside = index >= lo && index <= hi
        const result = done && index === lo
        const cls = ['fmr2-cell', result ? 'fmr2-cell--result' : '', index === mid ? 'fmr2-cell--mid' : '', !inside ? 'fmr2-cell--dim' : ''].filter(Boolean).join(' ')
        return <div key={index} role="listitem" className="fmr2-col">
          <div className={cls}>{value}</div>
          <span className="fmr2-idx">{index}</span>
          <div className="fmr2-ptrs">{pointers(index).map(name => <span key={name} className={`fmr2-ptr fmr2-ptr--${name}`}>{name}</span>)}</div>
        </div>
      })}
    </div>
    {step.compare && explain[step.phase] && <p className="fmr2-compare">
      nums[mid] = {step.compare.left}, nums[hi] = {step.compare.right}. {explain[step.phase]}
    </p>}
    {done && <div className="fmr2-result">Minimum = {step.result}</div>}
    <style>{`
      .fmr2-scene{display:flex;flex-direction:column;gap:12px}
      .fmr2-array{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:12px 4px}
      .fmr2-col{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:40px}
      .fmr2-cell{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-weight:700}
      .fmr2-cell--mid{border:2px solid #f97316;background:#ffedd5;color:#0f172a;}
      .fmr2-cell--result{border:3px solid #16a34a;background:#dcfce7;color:#15803d}
      .fmr2-cell--dim{opacity:.35;text-decoration:line-through}
      .fmr2-idx{font-size:11px;color:var(--text-muted)}
      .fmr2-ptrs{display:flex;flex-direction:column;gap:1px;min-height:28px}
      .fmr2-ptr{font-size:10px;padding:0 4px;border-radius:3px;color:#fff}
      .fmr2-ptr--lo{background:#2563eb}
      .fmr2-ptr--mid{background:#f97316}
      .fmr2-ptr--hi{background:#7c3aed}
      .fmr2-compare{margin:0;padding:8px;border-radius:6px;background:var(--surface);font-size:13px}
      .fmr2-result{padding:10px;border-radius:6px;border:2px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:600;text-align:center}
    `}</style>
  </div>
}
