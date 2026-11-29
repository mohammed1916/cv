// Unique scene for Problem 228: the sorted values as chips, the run being scanned highlighted from its start
// to the current index, and the ranges written so far. It reads only the frame it is given.
export default function RunsScene({ run, step }) {
  const nums = run.input
  const inRun = index => step.start !== null && index >= nums.indexOf(step.start) && index <= step.i
  return <div className="rs-scene">
    <section aria-label="Sorted values">
      <h4>Sorted values (the current value is outlined)</h4>
      <div className="rs-values">
        {nums.length === 0 ? <span className="rs-empty">No values.</span>
          : nums.map((value, index) => {
            const cls = [
              'rs-chip',
              inRun(index) ? 'rs-chip--run' : '',
              index === step.i ? 'rs-chip--current' : '',
            ].join(' ')
            return <span key={index} className={cls}>{value}</span>
          })}
      </div>
      {step.start !== null && <p className="rs-hint">Current run starts at {step.start} and reaches index {step.i}; this run is shaded.</p>}
    </section>
    <section aria-label="Ranges written so far">
      <h4>Ranges written so far</h4>
      <div className="rs-ranges">
        {step.ranges.length === 0 ? <span className="rs-empty">none yet</span>
          : step.ranges.map((text, index) => <span key={index}
            className={index === step.ranges.length - 1 && step.phase === 'close' ? 'rs-range rs-range--new' : 'rs-range'}>"{text}"</span>)}
      </div>
    </section>
    <style>{`
      .rs-scene{display:flex;flex-direction:column;gap:12px}
      .rs-scene h4{margin:0 0 6px;font-size:12px}
      .rs-values,.rs-ranges{display:flex;gap:6px;flex-wrap:wrap;padding:8px;border-radius:4px;background:var(--surface);min-height:40px}
      .rs-chip{padding:6px 9px;border:1px solid var(--border);border-radius:4px;font-weight:700;font-size:13px;background:#f3f4f6;color:#111827}
      .rs-chip--run{background:#d1fae5;border-color:#10b981;color:#0f172a;}
      .rs-chip--current{outline:3px solid #f59e0b;outline-offset:1px}
      .rs-hint{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .rs-range{padding:6px 10px;border:1px solid #10b981;border-radius:4px;background:#ecfdf5;color:#065f46;font-weight:700;font-size:13px}
      .rs-range--new{border:2px solid #059669;background:#a7f3d0;color:#0f172a;}
      .rs-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
