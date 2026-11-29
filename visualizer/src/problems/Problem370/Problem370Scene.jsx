// Unique scene for Problem 370: the difference array with its start and end marks, the running sum,
// and the result values filled in from left to right. It reads only the frame it is given.
export default function Problem370Scene({ run, step }) {
  const { length } = run.input
  const cell = (value, key, classes, label) => <div key={key} className="p370-slot">
    <div className={`p370-cell${classes ? ` ${classes}` : ''}`}><strong>{value === null ? '·' : value}</strong></div>
    <span className="p370-index">{label}</span>
  </div>

  return <div className="p370-scene">
    <section aria-label="Difference array">
      <h4>Difference array</h4>
      <div className="p370-row">
        {step.diff.map((value, index) => {
          const classes = [
            step.mark === index && 'p370-cell--mark',
            step.currentUpdate && (index === step.currentUpdate[0] || index === step.currentUpdate[1] + 1) && 'p370-cell--update',
            step.cursor === index && 'p370-cell--cursor',
          ].filter(Boolean).join(' ')
          return cell(value, index, classes, index === length ? `${index} end` : `${index}`)
        })}
      </div>
    </section>
    <section aria-label="Running sum and result">
      <h4>Running sum: {step.running ?? '—'}</h4>
      <div className="p370-row">
        {step.result.map((value, index) => cell(value, index, step.cursor === index ? 'p370-cell--cursor' : (value === null ? 'p370-cell--empty' : 'p370-cell--done'), `${index}`))}
      </div>
    </section>
    {step.currentUpdate && <p className="p370-note">Current update: start {step.currentUpdate[0]}, end {step.currentUpdate[1]}, inc {step.currentUpdate[2]}.</p>}
    <style>{`
      .p370-scene{display:flex;flex-direction:column;gap:12px}
      .p370-scene h4{margin:0 0 6px;font-size:12px}
      .p370-row{display:flex;gap:6px;flex-wrap:wrap;padding:4px}
      .p370-slot{display:flex;flex-direction:column;align-items:center;min-width:40px}
      .p370-cell{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;transition:background .2s}
      .p370-cell strong{font-size:13px}
      .p370-cell--mark{background:#fde68a;border-color:#b45309;color:#0f172a;}
      .p370-cell--update{outline:2px solid #0ea5e9}
      .p370-cell--cursor{background:#fbcfe8;border-color:#be185d;color:#0f172a;}
      .p370-cell--done{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .p370-cell--empty{color:var(--text-muted);border-style:dashed}
      .p370-index{font-size:11px;color:var(--text-muted);margin-top:3px}
      .p370-note{margin:0;font-size:13px}
    `}</style>
  </div>
}
