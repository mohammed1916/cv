import './ApproachPanel.css';

// The one control for the approach: a plain dropdown, its complexity, and a button that opens the Alternatives stage.
export default function ApproachPanel({ approaches, index, onPick, onExplore }) {
  const current = approaches[index];
  return <section className="approach-panel" aria-label="Active approach">
    <div className="approach-panel__row">
      <select className="approach-panel__select" aria-label="Active approach" value={index}
        onChange={event => onPick(approaches[Number(event.target.value)].id)}>
        {approaches.map((item, k) => <option key={item.id} value={k}>{`${k + 1} of ${approaches.length} · ${item.label}`}</option>)}
      </select>
      {current?.complexity && <span className="approach-panel__pill">{current.complexity}</span>}
      {approaches.length > 1 && <button type="button" className="approach-panel__explore" onClick={onExplore}>Explore all {approaches.length} approaches</button>}
    </div>
  </section>;
}
