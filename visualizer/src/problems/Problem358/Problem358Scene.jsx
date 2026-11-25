import './Problem358Scene.css'

// Unique scene for Problem 358: frequency bars, available and cooling-down characters, and the growing result.
// Reads only the frame it receives.
export default function RearrangeSpacedScene({ run, step }) {
  const maxCount = Math.max(1, ...step.freq.map(entry => entry.count))
  const cells = [...run.input.s]
  return <div className="rs-scene">
    <section aria-label="Character frequency">
      <h4>Character frequency (k = {run.input.k})</h4>
      {step.freq.map(entry => {
        const remaining = step.available.find(item => item.ch === entry.ch)?.count
          ?? step.waiting.find(item => item.ch === entry.ch)?.count ?? 0
        return <div key={entry.ch} className="rs-freq-row">
          <span className="rs-freq-label">{entry.ch}</span>
          <div className="rs-freq-track" role="img" aria-label={`${entry.ch}: ${remaining} of ${entry.count} left`}>
            <span className="rs-freq-fill" style={{ width: `${(remaining / maxCount) * 100}%` }} />
          </div>
          <span className="rs-freq-count">{remaining}/{entry.count}</span>
        </div>
      })}
    </section>
    <section aria-label="Available and cooling down">
      <h4>Available ({step.available.length})</h4>
      <div className="rs-chips">
        {step.available.length === 0 ? <span className="rs-muted">none</span>
          : step.available.map(item => <span key={item.ch} className="rs-chip rs-chip--ready">{item.ch}×{item.count}</span>)}
      </div>
      <h4>Cooling down ({step.waiting.length})</h4>
      <div className="rs-chips">
        {step.waiting.length === 0 ? <span className="rs-muted">none</span>
          : step.waiting.map(item => <span key={`${item.ch}-${item.readyAt}`} className="rs-chip rs-chip--wait">
            {item.ch}×{item.count} ready at {item.readyAt}</span>)}
      </div>
    </section>
    <section aria-label="Result so far">
      <h4>Result ({step.result.length} of {cells.length})</h4>
      <div className="rs-result">
        {cells.map((_, index) => {
          const ch = step.result[index]
          const isLast = index === step.result.length - 1 && step.placed !== undefined
          return <span key={index} className={`rs-cell${ch ? ' rs-cell--filled' : ''}${isLast ? ' rs-cell--new' : ''}`}>{ch ?? '·'}</span>
        })}
      </div>
      {step.result.length === 0 && run.result === '' && <p className="rs-muted">No valid arrangement: the result is empty.</p>}
    </section>
  </div>
}
