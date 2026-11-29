import { COLOR_NAMES } from './algorithm'

// Unique scene for Problem 256: the current house's three colour choices, the cheapest previous
// colour each one takes, and the totals before and after this house. It reads only the frame it is given.
export default function PaintHouseScene({ run, step }) {
  const houses = run.input.length
  if (houses === 0) {
    return <div className="ph-scene"><p className="ph-empty">No houses: nothing to paint.</p><style>{SCENE_CSS}</style></div>
  }
  const hasPrev = step.prev.length === 3
  return <div className="ph-scene">
    <section aria-label="Current house">
      <h4>{step.row >= 0 ? `House ${step.row + 1} of ${houses}` : 'Houses'}</h4>
      <div className="ph-row">
        {COLOR_NAMES.map((name, color) => {
          const pick = step.pick[color]
          const hasPick = typeof pick === 'number'
          return <div key={name} className={`ph-cell${step.activeColor === color ? ' ph-cell--active' : ''}`}>
            <strong>{name}</strong>
            <span>cost {step.cost ? step.cost[color] : '–'}</span>
            {typeof step.next[color] === 'number' && <span>total {step.next[color]}</span>}
            {hasPick && hasPrev && <span className="ph-pick">from {COLOR_NAMES[pick]} ({step.prev[pick]})</span>}
          </div>
        })}
      </div>
    </section>
    {hasPrev && <section aria-label="Totals before this house">
      <h4>Totals before this house</h4>
      <div className="ph-chips">{step.prev.map((total, color) => <span key={color} className="ph-chip">{COLOR_NAMES[color]} {total}</span>)}</div>
    </section>}
    <section aria-label="Totals after this house">
      <h4>{step.phase === 'done' ? 'Final totals' : 'Current totals'}</h4>
      {step.dp.length === 0 ? <span className="ph-empty">none yet</span>
        : <div className="ph-chips">{step.dp.map((total, color) => <span key={color} className="ph-chip ph-chip--dp">{COLOR_NAMES[color]} {total}</span>)}</div>}
      {step.phase === 'done' && <strong className="ph-result">Minimum: {step.result}</strong>}
    </section>
    <style>{SCENE_CSS}</style>
  </div>
}

const SCENE_CSS = `
  .ph-scene{display:flex;flex-direction:column;gap:12px}
  .ph-scene h4{margin:0 0 6px;font-size:12px}
  .ph-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .ph-cell{display:flex;flex-direction:column;gap:3px;padding:8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
  .ph-cell--active{border:2px solid #f59e0b;background:#fef3c7; color:#0f172a; }
  .ph-pick{color:#1e40af}
  .ph-chips{display:flex;gap:6px;flex-wrap:wrap}
  .ph-chip{padding:4px 8px;border-radius:4px;background:#f3f4f6;color:#111827;font-size:12px}
  .ph-chip--dp{background:#dbeafe;color:#1e40af;font-weight:700}
  .ph-result{font-size:15px;color:#15803d}
  .ph-empty{color:var(--text-muted);font-size:12px;margin:0}
`
