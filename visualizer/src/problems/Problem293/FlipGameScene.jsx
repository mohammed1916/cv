// Unique scene for Problem 293: the state as a strip with the scanned pair marked, and the list
// of next states built so far. Reads only the frame it is given.
export default function FlipGameScene({ run, step }) {
  const cells = [...run.input]
  const pairStart = step.index
  const pairSet = new Set(pairStart === null || pairStart === undefined ? [] : [pairStart, pairStart + 1])
  return <div className="fg-scene">
    <section aria-label="Current state">
      <h4>State</h4>
      <div className="fg-strip">
        {cells.map((cell, index) => {
          const scanned = pairSet.has(index)
          const cls = `fg-cell${cell === '+' ? ' fg-cell--plus' : ' fg-cell--minus'}${scanned ? ' fg-cell--scan' : ''}`
          return <span key={index} className={cls} title={`position ${index}`}>{cell}</span>
        })}
      </div>
      <p className="fg-note">{pairStart === null || pairStart === undefined ? 'Scanning finished or not started.' : `Pair at positions ${pairStart} and ${pairStart + 1}.`}</p>
    </section>
    <section aria-label="Next states">
      <h4>Next states ({step.output.length} of {run.result.length})</h4>
      <div className="fg-list">
        {step.output.length === 0 ? <span className="fg-empty">none yet</span>
          : step.output.map((state, index) => <code key={`${index}-${state}`} className={step.phase === 'flip' && index === step.output.length - 1 ? 'fg-next fg-next--new' : 'fg-next'}>{state}</code>)}
      </div>
    </section>
    <style>{`
      .fg-scene{display:flex;flex-direction:column;gap:12px}
      .fg-scene h4{margin:0 0 6px;font-size:12px}
      .fg-strip,.fg-list{display:flex;flex-wrap:wrap;gap:4px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .fg-cell{display:inline-flex;align-items:center;justify-content:center;width:28px;height:32px;border-radius:5px;border:1px solid var(--border);font-weight:700;font-family:monospace}
      .fg-cell--plus{background:#dbeafe;color:#1e40af}
      .fg-cell--minus{background:#f3f4f6;color:#374151}
      .fg-cell--scan{outline:3px solid #f59e0b;outline-offset:1px}
      .fg-next{padding:6px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-size:13px}
      .fg-next--new{border:2px solid #22c55e}
      .fg-empty,.fg-note{color:var(--text-muted);font-size:12px;margin:4px 0 0}
    `}</style>
  </div>
}
