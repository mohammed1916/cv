// Unique scene for Problem 268: the number line 0..n. Values are marked as they are added,
// the running total and expected sum are shown, and the gap is highlighted at the end.
export default function Problem268Scene({ run, step }) {
  const n = run.input.length
  const added = new Set(run.input.slice(0, step.index + 1))
  const current = step.index >= 0 && step.phase === 'accumulate' ? run.input[step.index] : null
  const finished = step.phase === 'done'
  return <div className="p268-scene">
    <section aria-label="Number line">
      <h4>Values 0 to {n} (filled = already in the input)</h4>
      <div className="p268-line">{Array.from({ length: n + 1 }, (_, value) => {
        const isMissing = finished && value === step.result
        const isAdded = added.has(value)
        const cls = isMissing ? 'p268-cell--missing' : current === value ? 'p268-cell--current' : isAdded ? 'p268-cell--added' : ''
        return <span key={value} className={`p268-cell ${cls}`}>{value}</span>
      })}</div>
    </section>
    <section aria-label="Sums">
      <h4>Sums</h4>
      <div className="p268-sums">
        <span>expected n(n+1)/2: {step.expected ?? '–'}</span>
        <span>actual total so far: {step.total}</span>
        {finished && <strong>missing = {step.result}</strong>}
      </div>
    </section>
    {n === 0 && <span className="p268-empty">No values were given, so the only value in range 0..0 is 0.</span>}
    <style>{`
      .p268-scene{display:flex;flex-direction:column;gap:12px}
      .p268-scene h4{margin:0 0 6px;font-size:12px}
      .p268-line{display:flex;flex-wrap:wrap;gap:4px}
      .p268-cell{min-width:30px;padding:5px 6px;text-align:center;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
      .p268-cell--added{background:#dcfce7;border-color:#22c55e;font-weight:700;color:#0f172a;}
      .p268-cell--current{background:#fbbf24;border-color:#d97706;font-weight:700;color:#0f172a;}
      .p268-cell--missing{background:#fecaca;border:2px solid #dc2626;font-weight:700;color:#0f172a;}
      .p268-sums{display:flex;flex-wrap:wrap;gap:12px;font-size:12px}
      .p268-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
