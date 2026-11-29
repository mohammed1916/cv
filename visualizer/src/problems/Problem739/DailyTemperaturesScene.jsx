import StackOperationView from '../../components/shared/StackOperationView';

// Unique scene for Problem 739: the temperature row with the current day and resolved days, the answer row,
// and the monotonic stack of day indices. It reads only the frame it is given, so seeking backward needs no history.
export default function DailyTemperaturesScene({ step }) {
  const temps = step.temps
  const resolved = step.phase === 'resolve' || step.phase === 'pop' ? step.j : null
  return <div className="dt-scene">
    <section aria-label="Temperatures">
      <h4>Temperatures (day index below)</h4>
      <div className="dt-row">
        {temps.map((t, index) => {
          const current = step.i === index
          const onStack = step.stack.includes(index)
          return <div key={index} className={`dt-cell${current ? ' dt-cell--current' : ''}${resolved === index ? ' dt-cell--popped' : ''}${onStack ? ' dt-cell--stack' : ''}`}>
            <strong>{t}</strong><small>{index}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Days until warmer">
      <h4>Days until warmer</h4>
      <div className="dt-row">
        {step.res.map((value, index) => <div key={index} className={`dt-answer${step.phase === 'resolve' && resolved === index ? ' dt-answer--new' : ''}`}>{value}</div>)}
      </div>
    </section>
    <section aria-label="Monotonic stack">
      <h4>Monotonic stack of day indices (top is most recent)</h4>
      <StackOperationView label="Stack" items={step.stack} popped={step.popped} />
    </section>
    <style>{`
      .dt-scene{display:flex;flex-direction:column;gap:12px}
      .dt-scene h4{margin:0 0 6px;font-size:12px}
      .dt-row{display:flex;flex-wrap:wrap;gap:6px}
      .dt-cell{min-width:44px;border:1px solid var(--border);border-radius:6px;padding:6px;text-align:center;display:grid;gap:2px;background:var(--surface)}
      .dt-cell strong{font-family:monospace;font-size:13px}
      .dt-cell small{color:var(--text-muted);font-size:10px}
      .dt-cell--stack{border-color:#0ea5e9}
      .dt-cell--current{background:#fde68a;border:2px solid #f59e0b;transform:translateY(-3px);color:#0f172a;}
      .dt-cell--popped{background:#fee2e2;border:2px solid #dc2626;color:#0f172a;}
      .dt-answer{min-width:44px;border-radius:6px;padding:6px;text-align:center;font-family:monospace;font-weight:700;border:1px solid #86efac;background:#f0fdf4;color:#15803d}
      .dt-answer--new{border:2px solid #22c55e;background:#bbf7d0;color:#0f172a;}
    `}</style>
  </div>
}
