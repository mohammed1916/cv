// Unique scene for Problem 153: the array with lo, mid and hi pointers. Positions
// outside the current window are dimmed, so the discarded half stays visible.
// It reads only the step it is given.
export default function FindMinRotatedScene({ run, step }) {
  const nums = run.input
  const { lo, hi, mid } = step
  const done = step.phase === 'done'
  const pointers = index => [
    index === lo && !done ? 'lo' : null,
    index === mid ? 'mid' : null,
    index === hi && !done ? 'hi' : null,
  ].filter(Boolean)
  return <div className="fmr-scene">
    <div className="fmr-array" role="list" aria-label="Array window">
      {nums.map((value, index) => {
        const inside = index >= lo && index <= hi
        const result = done && index === lo
        const cls = ['fmr-cell', result ? 'fmr-cell--result' : '', index === mid ? 'fmr-cell--mid' : '', !inside ? 'fmr-cell--dim' : ''].filter(Boolean).join(' ')
        return <div key={index} role="listitem" className="fmr-col">
          <div className={cls}>{value}</div>
          <span className="fmr-idx">{index}</span>
          <div className="fmr-ptrs">{pointers(index).map(name => <span key={name} className={`fmr-ptr fmr-ptr--${name}`}>{name}</span>)}</div>
        </div>
      })}
    </div>
    {step.compare && <p className="fmr-compare">
      nums[mid] = {step.compare.left} {step.compare.left > step.compare.right ? '>' : '<'} nums[hi] = {step.compare.right}
      {step.phase === 'go_right' ? ' → discard the left half (lo = mid + 1)' : ' → discard the right half (hi = mid)'}
    </p>}
    {done && <div className="fmr-result">Minimum = {step.result}</div>}
    <style>{`
      .fmr-scene{display:flex;flex-direction:column;gap:12px}
      .fmr-array{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:12px 4px}
      .fmr-col{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:40px}
      .fmr-cell{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-weight:700}
      .fmr-cell--mid{border:2px solid #f97316;background:#ffedd5;color:#0f172a;}
      .fmr-cell--result{border:3px solid #16a34a;background:#dcfce7;color:#15803d}
      .fmr-cell--dim{opacity:.35;text-decoration:line-through}
      .fmr-idx{font-size:11px;color:var(--text-muted)}
      .fmr-ptrs{display:flex;flex-direction:column;gap:1px;min-height:28px}
      .fmr-ptr{font-size:10px;padding:0 4px;border-radius:3px;color:#fff}
      .fmr-ptr--lo{background:#2563eb}
      .fmr-ptr--mid{background:#f97316}
      .fmr-ptr--hi{background:#7c3aed}
      .fmr-compare{margin:0;padding:8px;border-radius:6px;background:var(--surface);font-size:13px}
      .fmr-result{padding:10px;border-radius:6px;border:2px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:600;text-align:center}
    `}</style>
  </div>
}
