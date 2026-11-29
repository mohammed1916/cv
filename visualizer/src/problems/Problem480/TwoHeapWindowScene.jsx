// Unique scene for Problem 480: the window over the array, the two heaps with their tops,
// and the values waiting for lazy deletion. It reads only the frame it is given.
export default function TwoHeapWindowScene({ run, step }) {
  const nums = run.input.nums
  const k = run.input.k
  const pending = new Map(step.delayed.map(entry => [entry.value, entry.count]))
  const inWindow = index => step.windowStart !== null && index >= step.windowStart && index <= step.windowEnd
  const heapCell = (value, index, top) => <span key={`${index}-${value}`}
    className={`tw-cell${index === 0 ? ' tw-cell--top' : ''}${pending.has(value) ? ' tw-cell--stale' : ''}`}
    title={pending.has(value) ? 'Marked for lazy deletion (a copy of this value may be in either heap)' : undefined}>
    {value}{top && index === 0 ? ' top' : ''}{pending.has(value) ? ' ✕' : ''}</span>
  return <div className="tw-scene">
    <section aria-label="Sliding window">
      <h4>Window (k = {k})</h4>
      <div className="tw-strip">
        {nums.map((value, index) => <span key={index}
          className={`tw-num${inWindow(index) ? ' tw-num--in' : ''}${step.i === index ? ' tw-num--now' : ''}`}>{value}</span>)}
      </div>
    </section>
    <div className="tw-heaps">
      <section aria-label="Lower half, max-heap">
        <h4>small (max-heap) · {step.smallSize} live</h4>
        <div className="tw-cells">{step.small.length === 0 ? <span className="tw-empty">empty</span>
          : step.small.map((value, index) => heapCell(value, index, true))}</div>
      </section>
      <section aria-label="Upper half, min-heap">
        <h4>large (min-heap) · {step.largeSize} live</h4>
        <div className="tw-cells">{step.large.length === 0 ? <span className="tw-empty">empty</span>
          : step.large.map((value, index) => heapCell(value, index, true))}</div>
      </section>
    </div>
    <section aria-label="Pending lazy deletions">
      <h4>Marked for lazy deletion</h4>
      <div className="tw-cells">{step.delayed.length === 0 ? <span className="tw-empty">none</span>
        : step.delayed.map(entry => <span key={entry.value} className="tw-cell tw-cell--stale">{entry.value} × {entry.count}</span>)}</div>
    </section>
    <p className="tw-message">Median: <strong>{step.median === null ? 'not yet (window not full)' : step.median}</strong></p>
    <style>{`
      .tw-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .tw-scene h4{margin:0 0 6px;font-size:12px}
      .tw-strip{display:flex;gap:4px;flex-wrap:wrap}
      .tw-num{padding:4px 6px;border:1px solid var(--border);border-radius:4px;font:600 12px monospace;background:var(--surface2)}
      .tw-num--in{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .tw-num--now{outline:2px solid #f59e0b}
      .tw-heaps{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .tw-cells{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .tw-cell{padding:4px 7px;border:1px solid #2563eb;border-radius:4px;background:#eff6ff;color:#1e3a8a;font:700 12px monospace}
      .tw-cell--top{border-width:2px;background:#dbeafe;color:#0f172a;}
      .tw-cell--stale{border:1px dashed #dc2626;background:#fee2e2;color:#991b1b;text-decoration:line-through}
      .tw-empty,.tw-message{font-size:12px;color:var(--text-muted)}
      .tw-message{margin:0}
    `}</style>
  </div>
}
