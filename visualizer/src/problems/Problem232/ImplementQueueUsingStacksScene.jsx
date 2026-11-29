// Unique scene for Problem 232: the inbox and outbox stacks side by side, the
// queue front, the item being moved during a transfer, and the answer log.
export default function ImplementQueueUsingStacksScene({ run, step }) {
  const stack = (items, label, tone) => <div className={`q2-stack q2-stack--${tone}`} aria-label={`${label} stack`}>
    <span className="q2-stack-label">{label}</span>
    <div className="q2-stack-body">
      {items.length === 0 ? <span className="q2-empty">empty</span>
        : [...items].reverse().map((value, index) => <div key={index} className={`q2-item${index === 0 ? ' q2-item--top' : ''}`}>{value}</div>)}
    </div>
  </div>
  return <div className="q2-scene">
    <section aria-label="Two stacks">
      <h4>Stacks (top is at the top of each column)</h4>
      <div className="q2-stacks">
        {stack(step.inbox, 'Inbox', 'in')}
        <div className="q2-arrow" aria-hidden="true">→ pour →</div>
        {stack(step.outbox, 'Outbox', 'out')}
      </div>
    </section>
    <section aria-label="Queue front">
      <h4>Queue front</h4>
      <div className="q2-front">{step.front === null ? <span className="q2-empty">queue is empty</span> : <strong>{step.front}</strong>}</div>
      {step.moved !== null && <p className="q2-moved">Moving {step.moved} from the inbox to the outbox.</p>}
    </section>
    <section aria-label="Answers so far">
      <h4>Answers for operations {run.input.length > 0 ? `(${step.answers.length} of ${run.input.length})` : ''}</h4>
      <div className="q2-answers">
        {run.input.map((op, index) => {
          const done = index < step.answers.length
          const current = index === step.opIndex
          const label = op[0] === 'push' ? `push(${op[1]})` : `${op[0]}()`
          const value = done ? (step.answers[index] === null ? '—' : String(step.answers[index])) : ''
          return <span key={index} className={`q2-answer${current ? ' q2-answer--current' : ''}${done ? ' q2-answer--done' : ''}`}>
            {label} {value && `→ ${value}`}
          </span>
        })}
      </div>
    </section>
    <style>{`
      .q2-scene{display:flex;flex-direction:column;gap:12px}
      .q2-scene h4{margin:0 0 6px;font-size:12px}
      .q2-stacks{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap}
      .q2-stack{display:flex;flex-direction:column;gap:4px;min-width:110px}
      .q2-stack-label{font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-muted,#64748b)}
      .q2-stack-body{display:flex;flex-direction:column-reverse;gap:4px;min-height:140px;padding:6px;border:2px dashed var(--border,#cbd5e1);border-radius:8px}
      .q2-stack--in .q2-stack-body{background:#f0f9ff;color:#0f172a;}
      .q2-stack--out .q2-stack-body{background:#fdf4ff;color:#0f172a;}
      .q2-item{padding:4px 8px;border-radius:5px;border:1px solid var(--border,#cbd5e1);background:var(--surface,#fff);text-align:center;font-weight:700}
      .q2-item--top{border-color:#7c3aed;box-shadow:0 0 0 2px #ddd6fe}
      .q2-arrow{align-self:center;font-size:12px;color:var(--text-muted,#64748b)}
      .q2-empty{font-size:12px;color:var(--text-muted,#64748b)}
      .q2-front{padding:8px 12px;border:1px solid var(--border,#cbd5e1);border-radius:6px;font-size:16px}
      .q2-moved{margin:6px 0 0;font-size:12px;color:#b45309;font-weight:700}
      .q2-answers{display:flex;flex-wrap:wrap;gap:6px}
      .q2-answer{padding:3px 8px;border-radius:4px;background:#f3f4f6;font-size:12px;color:#0f172a;}
      .q2-answer--done{background:#e0f2fe;color:#0f172a;}
      .q2-answer--current{background:#fbbf24;font-weight:700;color:#0f172a;}
    `}</style>
  </div>
}
