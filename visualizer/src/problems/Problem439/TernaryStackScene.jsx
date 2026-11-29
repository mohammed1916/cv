// Unique scene for Problem 439: the expression as a token strip scanned right to left,
// the cursor, and the value stack where each condition collapses two entries into one.
export default function TernaryStackScene({ run, step }) {
  const expression = run.input
  const skipped = index => step.phase === 'skip_colon' && step.at === index
  const conditionCell = index => step.phase === 'process_ternary' && (step.at === index || step.at - 1 === index)
  return <div className="ts-scene">
    <section aria-label="Expression">
      <h4>Expression (scanned right to left)</h4>
      <div className="ts-strip">
        {[...expression].map((char, index) => {
          const cls = ['ts-cell',
            step.at === index ? 'ts-cell--cursor' : '',
            skipped(index) ? 'ts-cell--skip' : '',
            conditionCell(index) ? 'ts-cell--cond' : '',
          ].join(' ')
          return <span key={index} className={cls}><small>{index}</small>{char}</span>
        })}
      </div>
      <p className="ts-note">{step.at === null ? 'Scan finished.' : `Cursor at index ${step.at} ('${expression[step.at]}')`}</p>
    </section>
    <section aria-label="Value stack">
      <h4>Stack (top first)</h4>
      <div className="ts-stack">
        {step.stack.length === 0 ? <span className="ts-empty">empty</span>
          : [...step.stack].reverse().map((value, index) => <span key={index} className={index === 0 ? 'ts-value ts-value--top' : 'ts-value'}>{value}</span>)}
      </div>
      {step.phase === 'process_ternary' ? <p className="ts-note">Condition '{step.condition}' keeps the {step.condition === 'T' ? 'true' : 'false'} branch.</p> : null}
    </section>
    <style>{`
      .ts-scene{display:flex;flex-direction:column;gap:12px}
      .ts-scene h4{margin:0 0 6px;font-size:12px}
      .ts-strip{display:flex;gap:3px;flex-wrap:wrap}
      .ts-cell{min-width:24px;padding:4px 4px 2px;border:1px solid var(--border);border-radius:4px;text-align:center;font-family:monospace;font-size:14px;background:var(--surface)}
      .ts-cell small{display:block;font-size:9px;color:var(--text-muted)}
      .ts-cell--cursor{outline:2px solid #0284c7;background:#e0f2fe;color:#0f172a;}
      .ts-cell--skip{opacity:.5;text-decoration:line-through}
      .ts-cell--cond{background:#fef3c7;border-color:#b45309;color:#0f172a;}
      .ts-stack{display:flex;flex-direction:column;gap:4px;align-items:flex-start;min-height:34px}
      .ts-value{padding:4px 12px;border:1px solid var(--border);border-radius:4px;font-family:monospace;background:var(--surface)}
      .ts-value--top{border:2px solid #0284c7;font-weight:700}
      .ts-empty,.ts-note{font-size:12px;color:var(--text-muted);margin:4px 0}
    `}</style>
  </div>
}
