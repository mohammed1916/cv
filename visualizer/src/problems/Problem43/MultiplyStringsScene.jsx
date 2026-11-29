// Unique scene for Problem 43: both factors as digit rows with the current digit pair,
// the result cell row with the two target cells, and the carry being moved left.
export default function MultiplyStringsScene({ run, step }) {
  const [num1, num2] = run.input
  const result = step.result
  return <div className="ms-scene">
    <section aria-label="Factors">
      <h4>num1 and num2 (digits, current pair highlighted)</h4>
      <div className="ms-row">
        {[...num1].map((digit, index) => <span key={`a${index}`} className={`ms-digit${index === step.i ? ' ms-digit--current' : ''}`}>{digit}</span>)}
      </div>
      <div className="ms-row">
        {[...num2].map((digit, index) => <span key={`b${index}`} className={`ms-digit${index === step.j ? ' ms-digit--current' : ''}`}>{digit}</span>)}
      </div>
      {step.product !== null ? <p className="ms-text">{step.i >= 0 && step.j >= 0 ? `Product of the pair: ${step.product}` : ''}</p> : null}
    </section>
    <section aria-label="Result cells">
      <h4>Result cells (index shown below each cell)</h4>
      <div className="ms-row">
        {result.map((value, index) => {
          const cls = ['ms-cell',
            index === step.p1 ? 'ms-cell--tens' : '',
            index === step.p2 ? 'ms-cell--ones' : ''].join(' ')
          return <div key={index} className={cls}>
            <strong>{value}</strong><small>{index}</small>
          </div>
        })}
      </div>
      <p className="ms-text">
        {step.p1 >= 0 ? `Lower cell result[${step.p1}] receives the carry; result[${step.p2}] keeps the ones digit.` : 'Each digit pair adds into two cells.'}
      </p>
    </section>
    <section aria-label="Answer so far">
      <h4>Current string</h4>
      <div className="ms-answer">{step.phase === 'done' ? result.join('').replace(/^0+(?=\d)/, '') || '0' : 'in progress'}</div>
    </section>
    <style>{`
      .ms-scene{display:flex;flex-direction:column;gap:12px}
      .ms-scene h4{margin:0 0 6px;font-size:12px}
      .ms-row{display:flex;gap:4px;flex-wrap:wrap}
      .ms-digit{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-weight:700}
      .ms-digit--current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .ms-cell{min-width:34px;padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center;display:flex;flex-direction:column;align-items:center}
      .ms-cell small{font-size:10px;color:var(--text-muted)}
      .ms-cell--tens{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .ms-cell--ones{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .ms-text{margin:6px 0 0;font-size:12px}
      .ms-answer{font-size:18px;font-weight:700;word-break:break-all}
    `}</style>
  </div>
}
