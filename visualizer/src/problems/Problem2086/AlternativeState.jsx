import './AlternativeState.css';

// Side panel: the variables the code holds at one route step, as key = value lines.
// Values come from the traced run (derivedFlows.json); nothing is typed in here.
export default function AlternativeState({ state, step, total, nodeLabel }) {
  const entries = Object.entries(state ?? {});
  return <section className="alt-state" aria-label={`State at step ${step + 1} of ${total}`}>
    <header className="alt-state__head">
      <strong>State</strong>
      <span>step {step + 1} of {total}</span>
    </header>
    {nodeLabel && <code className="alt-state__code">{nodeLabel}</code>}
    {entries.length === 0
      ? <p className="alt-state__empty">No variables yet.</p>
      : <dl className="alt-state__list">
        {entries.map(([key, value]) => <div key={key} className="alt-state__row">
          <dt>{key}</dt>
          <dd>{Array.isArray(value) ? `[${value.join(', ')}]` : JSON.stringify(value)}</dd>
        </div>)}
      </dl>}
  </section>;
}
