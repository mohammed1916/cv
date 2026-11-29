// Unique scene for Problem 414: the value row, three rank slots and the verdict for the current value.
// It reads only the frame it is given, so seeking backward needs no history.
const SLOTS = [
  { key: 'first', label: '1st maximum', updated: 'update_first' },
  { key: 'second', label: '2nd maximum', updated: 'update_second' },
  { key: 'third', label: '3rd maximum', updated: 'update_third' },
]

export default function ThirdMaxScene({ run, step }) {
  const nums = run.input
  const done = step.phase === 'done'
  return <div className="tm-scene">
    <section aria-label="Values">
      <h4>Values (current value outlined)</h4>
      <div className="tm-row">
        {nums.map((value, index) => {
          const classes = ['tm-cell']
          if (index === step.index) classes.push('tm-cell--current')
          if (step.index != null && index < step.index) classes.push('tm-cell--seen')
          return <div key={index} className={classes.join(' ')}><small>{index}</small><strong>{value}</strong></div>
        })}
      </div>
    </section>
    <section aria-label="Ranks">
      <h4>Top three distinct values</h4>
      <div className="tm-ranks">
        {SLOTS.map(slot => {
          const value = step[slot.key]
          const changed = step.phase === slot.updated
          return <div key={slot.key} className={`tm-slot${value === null ? ' tm-slot--empty' : ''}${changed ? ' tm-slot--changed' : ''}`}>
            <span>{slot.label}</span>
            <strong>{value === null ? '—' : value}</strong>
          </div>
        })}
      </div>
    </section>
    {step.phase === 'skip' && <p className="tm-verdict">
      {step.reason === 'duplicate' ? 'Duplicate of a tracked maximum: skipped so ranks count distinct values.' : 'Not larger than the third maximum: nothing changes.'}
    </p>}
    <div className="tm-result">
      <span>{done ? 'Result' : 'Current answer if the scan ended now'}</span>
      <strong>{step.third !== null ? step.third : (step.first !== null ? step.first : '—')}</strong>
      {done && step.third === null && <small>Fewer than three distinct values, so the maximum is returned.</small>}
    </div>
    <style>{`
      .tm-scene{display:flex;flex-direction:column;gap:12px}
      .tm-scene h4{margin:0 0 6px;font-size:12px}
      .tm-row{display:flex;gap:6px;flex-wrap:wrap}
      .tm-cell{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px;border:2px solid var(--border);border-radius:6px;background:var(--surface2)}
      .tm-cell small{font-size:10px;color:var(--text-muted)}
      .tm-cell strong{font-size:14px}
      .tm-cell--seen{opacity:.6}
      .tm-cell--current{border-color:#6366f1;background:#c7d2fe;color:#0f172a;}
      .tm-ranks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .tm-slot{display:flex;flex-direction:column;gap:4px;padding:10px;border:2px solid #0284c7;border-radius:6px;background:#dbeafe;color:#0c4a6e;font-size:12px}
      .tm-slot strong{font-size:18px;font-family:monospace}
      .tm-slot--empty{border-color:var(--border);background:var(--surface2);color:var(--text-muted)}
      .tm-slot--changed{border-color:#f59e0b;background:#fef3c7;color:#92400e}
      .tm-verdict{margin:0;padding:6px 10px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);font-size:12px;color:var(--text-muted)}
      .tm-result{display:flex;flex-direction:column;gap:4px;padding:10px 12px;border:2px solid #be185d;border-radius:6px;background:#fce7f3;color:#831843}
      .tm-result strong{font-size:22px;font-family:monospace;color:#be185d}
      .tm-result small{font-size:11px}
    `}</style>
  </div>
}
