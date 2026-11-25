import './Problem357Scene.css'

// Unique scene for Problem 357: place-value choices per length and the running total.
// Reads only the frame it receives, so seeking backward needs no history.
export default function CountUniqueDigitsScene({ run, step }) {
  const maxCount = Math.max(run.result, 1)
  return <div className="cud-scene">
    <section aria-label="Place choices">
      <h4>Choices for each place (length {step.length})</h4>
      {step.positions.length === 0
        ? <p className="cud-muted">Only the number 0 is considered.</p>
        : <div className="cud-places">
          {step.positions.map((choices, index) => (
            <div key={index} className={`cud-place${index === step.positions.length - 1 && step.multiplier !== null ? ' cud-place--new' : ''}`}>
              <strong>{choices}</strong>
              <span>place {index + 1}</span>
            </div>
          ))}
        </div>}
      {step.multiplier !== null && <p className="cud-note">New place multiplier: {step.multiplier} digits still unused.</p>}
    </section>
    <section aria-label="Running count">
      <h4>Running count: {step.count}</h4>
      <div className="cud-bar" role="img" aria-label={`Count ${step.count} of ${run.result}`}>
        <span style={{ width: `${(step.count / maxCount) * 100}%` }} />
      </div>
      <p className="cud-muted">Available digits for the next place: {step.available}</p>
    </section>
    <section aria-label="Counts by length">
      <h4>Counts by length</h4>
      <ul className="cud-groups">
        {step.groups.map(group => <li key={group.length}>
          {group.length === 1 ? '1-digit (0-9)' : `${group.length}-digit`}: <b>{group.count}</b>
        </li>)}
      </ul>
    </section>
  </div>
}
