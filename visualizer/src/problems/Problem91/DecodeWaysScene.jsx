// Unique scene for Problem 91: the digit string, the prefix dp row and the pair check.
// It reads only the frame it is given, so seeking backward needs no history.
export default function DecodeWaysScene({ run, step }) {
  const s = run.input
  const i = step.i
  const current = i ?? -1
  const isZeroStart = s[0] === '0'
  return <div className="dw-scene">
    <section aria-label="Digit string">
      <h4>Digits</h4>
      <div className="dw-row">
        {[...s].map((ch, idx) => {
          const one = current >= 1 && idx === current - 1 && step.phase !== 'check'
          const two = current >= 2 && (idx === current - 2) && (step.phase === 'add_two' || step.phase === 'zero')
          return <div key={idx} className={`dw-char${one ? ' dw-char--one' : ''}${two ? ' dw-char--two' : ''}`}>
            <b>{ch}</b><span>{idx}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Prefix table">
      <h4>dp table ({step.dp.length} of {s.length + 1} filled)</h4>
      <div className="dw-row">
        {step.dp.map((value, idx) => {
          const cls = idx === current ? ' dw-cell--current' : step.phase === 'done' && idx === s.length ? ' dw-cell--result' : ''
          return <div key={idx} className={`dw-cell${cls}`}>
            <b>{value}</b><span>[{idx}]</span>
          </div>
        })}
      </div>
    </section>
    {i !== null && i !== undefined && <section aria-label="Current checks" className="dw-checks">
      <span className={step.one !== 0 ? 'dw-ok' : 'dw-no'}>
        single "{s[i - 1]}" = {step.one}: {step.one !== 0 ? 'valid, adds dp[' + (i - 1) + ']' : 'invalid alone'}
      </span>
      <span className={step.two >= 10 && step.two <= 26 ? 'dw-ok' : 'dw-no'}>
        pair "{s.slice(i - 2, i)}" = {step.two}: {step.two >= 10 && step.two <= 26 ? 'valid, adds dp[' + (i - 2) + ']' : 'outside 10 to 26'}
      </span>
    </section>}
    {step.phase === 'done' && <p className="dw-result" role="status">{step.result} way{step.result === 1 ? '' : 's'} to decode "{s}"{isZeroStart ? ' (leading zero)' : ''}</p>}
    <style>{`
      .dw-scene{display:flex;flex-direction:column;gap:12px}
      .dw-scene h4{margin:0 0 6px;font-size:12px}
      .dw-row{display:flex;flex-wrap:wrap;gap:6px}
      .dw-char,.dw-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:13px}
      .dw-char span,.dw-cell span{font-size:10px;color:var(--text-muted)}
      .dw-char--one{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a;}
      .dw-char--two{border:2px dashed #f59e0b;background:#fef3c7;color:#0f172a;}
      .dw-cell--current{border:2px solid #0ea5e9;background:#dbeafe;transform:translateY(-4px);color:#0f172a;}
      .dw-cell--result{border:2px solid #22c55e;background:#dcfce7;color:#0f172a;}
      .dw-checks{display:flex;flex-direction:column;gap:4px;font-size:12px}
      .dw-ok{color:#15803d}
      .dw-no{color:#b91c1c}
      .dw-result{margin:0;font-weight:700}
    `}</style>
  </div>
}
