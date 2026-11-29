// Unique scene for Problem 219: the array with the sliding window of indices highlighted.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ContainsDuplicateIIScene({ run, step }) {
  const { nums, k } = step
  const inWindow = new Set(step.window)
  return <div className="cd2-scene">
    <p className="cd2-note">Window of the last k = {k} indices. Each tile is one array index.</p>
    <section aria-label="Array with sliding window">
      <h4>Array</h4>
      <div className="cd2-row">
        {nums.map((value, index) => {
          const cls = ['cd2-tile',
            inWindow.has(index) ? 'cd2-tile--window' : '',
            index === step.i ? 'cd2-tile--current' : '',
            index === step.match ? 'cd2-tile--match' : '',
            index === step.removed ? 'cd2-tile--removed' : ''].filter(Boolean).join(' ')
          return <div key={index} className={cls}>
            <span className="cd2-index">{index}</span>
            <strong>{value}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Window indices">
      <h4>Window indices ({step.window.length} of at most {k + 1} before sliding)</h4>
      <div className="cd2-row">
        {step.window.length === 0 ? <span className="cd2-empty">empty</span>
          : step.window.map(index => <span key={index} className="cd2-chip">{index}: {nums[index]}</span>)}
      </div>
    </section>
    <p className="cd2-result" role="status">
      {step.phase === 'match' ? `Result: true (indices ${step.match} and ${step.i})`
        : step.phase === 'done' ? 'Result: false' : `Result so far: ${run.result ? 'true' : 'pending'}`}
    </p>
    <style>{`
      .cd2-scene{display:flex;flex-direction:column;gap:12px}
      .cd2-scene h4{margin:0 0 6px;font-size:12px}
      .cd2-note{margin:0;font-size:12px;color:var(--text-muted)}
      .cd2-row{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .cd2-tile{display:flex;flex-direction:column;align-items:center;min-width:40px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .cd2-index{font-size:10px;color:var(--text-muted)}
      .cd2-tile strong{font-family:monospace}
      .cd2-tile--window{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .cd2-tile--current{outline:2px solid #f59e0b;outline-offset:1px}
      .cd2-tile--match{background:#fca5a5;border-color:#b91c1c;color:#0f172a;}
      .cd2-tile--removed{border-style:dashed;opacity:.6}
      .cd2-chip{padding:4px 8px;border:1px solid #2563eb;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-family:monospace;font-size:12px}
      .cd2-empty{color:var(--text-muted);font-size:12px}
      .cd2-result{margin:0;font-weight:700;font-size:13px}
    `}</style>
  </div>
}
