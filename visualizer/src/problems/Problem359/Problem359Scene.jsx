import './Problem359Scene.css'

// Unique scene for Problem 359: request timeline, per-message print log and the decision for the current request.
// Reads only the frame it receives.
export default function LoggerRateLimiterScene({ run, step }) {
  const { requests, threshold } = run.input
  const span = Math.max(1, requests.length ? requests[requests.length - 1].timestamp : 1)
  return <div className="lr-scene">
    <section aria-label="Request timeline">
      <h4>Timeline (threshold {threshold})</h4>
      <div className="lr-timeline">
        {requests.map((request, index) => {
          const isCurrent = index === step.index
          const decided = index < step.index || (isCurrent && step.decision)
          const verdict = isCurrent && step.decision ? step.decision : null
          return <div key={index} className={`lr-tick${isCurrent ? ' lr-tick--current' : ''}${decided && !isCurrent ? ' lr-tick--past' : ''}`}
            style={{ left: `${(request.timestamp / span) * 100}%` }}>
            <span className={`lr-dot${verdict === 'accept' ? ' lr-dot--accept' : verdict === 'reject' ? ' lr-dot--reject' : ''}`} />
            <span className="lr-label">{request.message}@{request.timestamp}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Print log">
      <h4>Recorded last print times</h4>
      {step.log.length === 0 ? <p className="lr-muted">Empty: no message has been printed.</p>
        : <table className="lr-table">
          <thead><tr><th>Message</th><th>Last printed</th><th>Free again at</th></tr></thead>
          <tbody>{step.log.map(row => <tr key={row.key}>
            <td>{row.key}</td><td>{row.lastTime}</td><td>{row.nextAllowed}</td></tr>)}</tbody>
        </table>}
    </section>
    <section aria-label="Current decision">
      <h4>Decision</h4>
      <p className={`lr-decision${step.decision === 'accept' ? ' lr-decision--accept' : step.decision === 'reject' ? ' lr-decision--reject' : ''}`}>
        {step.decision ? step.decision.toUpperCase() : (step.key ? 'checking…' : 'waiting')}
      </p>
      {step.gap !== undefined && <p className="lr-muted">Gap since last print: {step.gap}</p>}
    </section>
    <section aria-label="Printed output">
      <h4>Printed ({step.printed.length})</h4>
      <ol className="lr-output">{step.printed.map((entry, index) => <li key={index}>{entry.key} at {entry.timestamp}</li>)}</ol>
    </section>
  </div>
}
