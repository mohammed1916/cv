import './RemoveInvalidParenthesesVisualizer.css'

// Unique scene for Problem 301: the string with its scan position, the removal budget,
// the live decision stack and the distinct results found so far.
// This shows the decision path, not the full recursion tree.
export default function RemoveInvalidParenthesesScene({ run, step }) {
  const removed = new Set(step.stack.filter(entry => entry.decision === 'remove').map(entry => entry.index))
  const done = step.phase === 'done'

  return (
    <div className="rip-scene">
      <section aria-label="Removal budget">
        <h4>Removal budget</h4>
        <div className="rip-budget">
          <span>"(" to remove: <strong>{step.leftRem}</strong> of {step.initialLeftRem}</span>
          <span>")" to remove: <strong>{step.rightRem}</strong> of {step.initialRightRem}</span>
          {step.scanLeft !== null && <span>scan: unmatched "(" {step.scanLeft}, unmatched ")" {step.scanRight}</span>}
        </div>
      </section>

      <section aria-label="Input string">
        <h4>Input s</h4>
        <div className="rip-tiles">
          {[...run.input].map((ch, index) => {
            const current = step.index === index
            const drop = removed.has(index) || (step.phase === 'remove' && current)
            return (
              <span key={index} className={`rip-tile${current ? ' rip-tile--current' : ''}${drop ? ' rip-tile--removed' : ''}`}>
                <b>{ch}</b><small>{index}</small>
              </span>
            )
          })}
        </div>
        <p className="rip-expr">Prefix built so far: <code>{step.expr || '(empty)'}</code></p>
      </section>

      <section aria-label="Decision stack">
        <h4>Decision path</h4>
        {step.stack.length === 0 ? <span className="rip-empty">no decisions yet</span> : (
          <ol className="rip-stack">
            {step.stack.map((entry, depth) => (
              <li key={`${entry.index}-${depth}`} style={{ paddingLeft: depth * 10 }} className={`rip-decision rip-decision--${entry.decision}`}>
                index {entry.index} <code>{entry.char}</code>: {entry.decision === 'remove' ? 'removed' : 'kept'}
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-label="Recorded answers">
        <h4>Results ({step.results.length}{done ? '' : ' so far'})</h4>
        <div className="rip-results">
          {step.results.length === 0 ? <span className="rip-empty">none recorded yet</span>
            : step.results.map((text, index) => (
              <span key={text} className={`rip-result${step.phase === 'record' && index === step.results.length - 1 ? ' rip-result--new' : ''}`}>{text || '""'}</span>
            ))}
        </div>
      </section>
      <p className={`rip-status${done ? ' done' : ''}`}>{step.message}</p>
    </div>
  )
}
