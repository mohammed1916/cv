// Unique scene for Problem 204: the number grid of the sieve. Each cell shows its value and its state
// in text as well as colour. It reads only the frame it is given.
export default function CountPrimesScene({ run, step }) {
  const cells = step.states.map((state, value) => ({ value, state }))
  const primesSoFar = cells.filter(cell => cell.state === 'prime').length
  const openCount = cells.filter(cell => cell.state === 'open').length
  return <div className="cp-scene">
    <div className="cp-legend" aria-label="Legend">
      <span className="cp-chip cp-chip--open">open: still possibly prime</span>
      <span className="cp-chip cp-chip--prime">prime</span>
      <span className="cp-chip cp-chip--composite">composite (marked)</span>
    </div>
    <p className="cp-facts">
      {step.i !== null && <span>i = <b>{step.i}</b></span>}
      {step.j !== null && <span>j = <b>{step.j}</b></span>}
      <span>confirmed prime: <b>{primesSoFar}</b></span>
      <span>still open: <b>{openCount}</b></span>
    </p>
    {cells.length === 0
      ? <p className="cp-empty">The sieve is skipped because n is {run.input} (at most 2).</p>
      : <div className="cp-grid" role="list" aria-label={`Candidates 0 to ${run.input - 1}`}>
          {cells.map(cell => {
            const current = cell.value === step.i || cell.value === step.j
            return <span role="listitem" key={cell.value}
              className={`cp-cell cp-cell--${cell.state}${current ? ' cp-cell--current' : ''}`}
              title={`${cell.value}: ${cell.state}`}>{cell.value}</span>
          })}
        </div>}
    {step.phase === 'done' && <p className="cp-result" role="status">Result: {run.result} primes below {run.input}.</p>}
    <style>{`
      .cp-scene{display:flex;flex-direction:column;gap:10px}
      .cp-legend,.cp-facts{display:flex;flex-wrap:wrap;gap:8px;margin:0;font-size:12px}
      .cp-chip{padding:3px 8px;border-radius:999px;border:1px solid var(--border)}
      .cp-chip--open{background:#f3f4f6;color:#111827}
      .cp-chip--prime{background:#dcfce7;border-color:#16a34a;color:#14532d}
      .cp-chip--composite{background:#fee2e2;border-color:#dc2626;color:#7f1d1d;text-decoration:line-through}
      .cp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(30px,1fr));gap:3px}
      .cp-cell{display:flex;align-items:center;justify-content:center;height:30px;border-radius:4px;border:1px solid var(--border);font-size:11px;font-variant-numeric:tabular-nums}
      .cp-cell--open{background:#f3f4f6;color:#111827}
      .cp-cell--prime{background:#86efac;border-color:#16a34a;color:#14532d;font-weight:700}
      .cp-cell--composite{background:#fecaca;color:#7f1d1d;text-decoration:line-through;opacity:.8}
      .cp-cell--current{outline:3px solid #f59e0b;outline-offset:1px}
      .cp-empty{font-size:12px;color:var(--text-muted);margin:0}
      .cp-result{margin:0;padding:8px;border-radius:6px;background:#dcfce7;color:#14532d;font-weight:700;font-size:13px}
    `}</style>
  </div>
}
