// Unique scene for Problem 494: the numbers with the signs chosen so far, the running total
// against the target, and the sign patterns counted so far. Reads only the frame it is given.
export default function TargetSumScene({ run, step }) {
  const { nums, target } = run.input
  const chosen = step.signs ?? []
  return <div className="ts-scene">
    <section aria-label="Sign choices">
      <h4>Signs chosen (target {target})</h4>
      <div className="ts-row">
        {nums.map((value, index) => {
          const sign = chosen[index]
          const current = step.phase === 'choose' && step.i === index
          return <div key={index} className={`ts-cell${current ? ' ts-cell--current' : ''}${sign === '-' ? ' ts-cell--minus' : sign === '+' ? ' ts-cell--plus' : ''}`}>
            <small>{sign ?? '?'}</small>
            <strong>{value}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Running total">
      <h4>Running total</h4>
      <div className="ts-total">
        <span>{step.total === null || step.total === undefined ? 'no total yet' : step.total}</span>
        <em>{step.matched === true ? 'equals target' : step.matched === false ? 'not the target' : ''}</em>
      </div>
    </section>
    <section aria-label="Counted patterns">
      <h4>Counted patterns: {step.count}</h4>
      <div className="ts-hits">
        {step.hits.length === 0 ? <span className="ts-empty">none yet</span>
          : step.hits.map((pattern, index) => <code key={`${pattern}-${index}`} className="ts-hit">{pattern}</code>)}
      </div>
    </section>
    <style>{`
      .ts-scene{display:flex;flex-direction:column;gap:12px}
      .ts-scene h4{margin:0 0 6px;font-size:12px}
      .ts-row{display:flex;flex-wrap:wrap;gap:6px}
      .ts-cell{min-width:44px;padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface2)}
      .ts-cell small{display:block;font-weight:800;font-size:14px;color:var(--text-muted)}
      .ts-cell strong{font-family:monospace;font-size:13px}
      .ts-cell--plus{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .ts-cell--minus{background:#fee2e2;border-color:#ef4444;color:#0f172a;}
      .ts-cell--current{outline:3px solid #ec4899}
      .ts-total{display:flex;gap:10px;align-items:baseline;padding:10px;border-radius:6px;background:#fce7f3;border:1px solid #ec4899;font-size:12px;color:#0f172a;}
      .ts-total span{font-family:monospace;font-size:18px;font-weight:700;color:#831843}
      .ts-total em{font-style:normal;color:#831843}
      .ts-hits{display:flex;flex-wrap:wrap;gap:6px;min-height:28px}
      .ts-hit{padding:4px 8px;border-radius:4px;background:#dcfce7;border:1px solid #22c55e;color:#166534;font-weight:700}
      .ts-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
