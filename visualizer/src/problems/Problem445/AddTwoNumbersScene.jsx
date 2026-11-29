// Two digit stacks (top = least significant digit) with the carry, and the result built digit by digit.
export default function AddTwoNumbersScene({ run, step }) {
  const { l1, l2 } = run.input
  const stackView = (label, full, remaining, popped) => <section aria-label={label}>
    <h4>{label}</h4>
    <div className="atn-stack">
      {full.map((d, index) => {
        const remainingCount = remaining.length
        const isPopped = index >= remainingCount
        const isTop = index === remainingCount - 1
        return <span key={index} className={`atn-digit${isPopped ? ' atn-digit--popped' : ''}${isTop && !isPopped ? ' atn-digit--top' : ''}${popped === index ? ' atn-digit--now' : ''}`}>{d}</span>
      })}
    </div>
    <small>top = least significant digit</small>
  </section>
  return <div className="atn-scene">
    <div className="atn-stacks">
      {stackView('First number', l1, step.s1, step.a !== null ? step.s1.length : null)}
      {stackView('Second number', l2, step.s2, step.b !== null ? step.s2.length : null)}
    </div>
    <div className="atn-stats" aria-label="Column state">
      <span>Carry: <b>{step.carry}</b></span>
      <span>Column sum: <b>{step.total ?? '-'}</b></span>
      <span>Digit written: <b>{step.digit ?? '-'}</b></span>
    </div>
    <section aria-label="Result so far">
      <h4>Result ({step.result.length} digit{step.result.length === 1 ? '' : 's'}, most significant first)</h4>
      <div className="atn-stack">
        {step.result.length === 0 ? <span className="atn-empty">empty</span>
          : step.result.map((d, index) => <span key={index} className={`atn-digit atn-digit--result${index === 0 && step.phase === 'digit_created' ? ' atn-digit--now' : ''}`}>{d}</span>)}
      </div>
    </section>
    <style>{`
      .atn-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .atn-scene h4{margin:0 0 6px;font-size:12px}
      .atn-scene small{color:var(--text-muted)}
      .atn-stacks{display:flex;gap:16px;flex-wrap:wrap}
      .atn-stack{display:flex;gap:4px;flex-wrap:wrap;min-height:32px}
      .atn-digit{min-width:26px;text-align:center;padding:4px 6px;border:2px solid var(--border);border-radius:5px;font-weight:700;background:var(--surface)}
      .atn-digit--top{border-color:#0ea5e9;background:#dbeafe;color:#0f172a;}
      .atn-digit--popped{opacity:.35;text-decoration:line-through}
      .atn-digit--now{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .atn-digit--result{border-color:#10b981;background:#ecfdf5;color:#0f172a;}
      .atn-stats{display:flex;gap:12px;flex-wrap:wrap}
      .atn-empty{color:var(--text-muted)}
    `}</style>
  </div>
}
