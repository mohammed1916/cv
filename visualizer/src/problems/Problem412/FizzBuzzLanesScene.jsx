// Unique scene for Problem 412: a number strip with two divisor lanes. The lane for 3 marks
// multiples of 3 and the lane for 5 marks multiples of 5, so each label is the lanes that light up.
// It reads only the frame it is given, so seeking backward needs no history.
export default function FizzBuzzLanesScene({ run, step }) {
  const n = run.input
  const numbers = Array.from({ length: n }, (_, index) => index + 1)
  const current = step.i
  const lit = value => (step.phase === 'done' ? false : value === current)

  return <div className="fl-scene">
    <section aria-label="Divisor lanes">
      <h4>Divisor lanes · current i = {current || '—'}</h4>
      <div className="fl-strip">
        {numbers.map(value => <div key={value} className="fl-col">
          <span className={`fl-mark fl-mark--three${value % 3 === 0 ? ' fl-mark--on' : ''}${lit(value) && value % 3 === 0 ? ' fl-mark--hit' : ''}`}>{value % 3 === 0 ? '3' : ''}</span>
          <span className={`fl-mark fl-mark--five${value % 5 === 0 ? ' fl-mark--on' : ''}${lit(value) && value % 5 === 0 ? ' fl-mark--hit' : ''}`}>{value % 5 === 0 ? '5' : ''}</span>
          <span className={`fl-num${lit(value) ? ' fl-num--current' : ''}${value < current ? ' fl-num--done' : ''}`}>{value}</span>
        </div>)}
      </div>
    </section>
    <section aria-label="Remainders">
      <div className="fl-summary">
        <span><b>i mod 3</b> <code>{step.rem3 ?? '—'}</code></span>
        <span><b>i mod 5</b> <code>{step.rem5 ?? '—'}</code></span>
        <span className="fl-label"><b>Output</b> <code>{step.label ?? (step.phase === 'done' ? 'done' : '—')}</code></span>
      </div>
    </section>
    <section aria-label="Answer so far">
      <h4>Answer so far · {step.results.length} of {n}</h4>
      <div className="fl-results">
        {step.results.length === 0 ? <span className="fl-empty">empty</span>
          : step.results.map((text, index) => <span key={index} className={`fl-chip${index === step.results.length - 1 && step.label ? ' fl-chip--new' : ''}${/^Fizz|^Buzz/.test(text) ? ' fl-chip--word' : ''}`}>{text}</span>)}
      </div>
    </section>
    <style>{`
      .fl-scene{display:flex;flex-direction:column;gap:12px}
      .fl-scene h4{margin:0 0 6px;font-size:12px}
      .fl-strip{display:flex;flex-wrap:wrap;gap:3px;font-size:11px}
      .fl-col{display:flex;flex-direction:column;gap:2px;align-items:stretch;min-width:26px;flex:0 0 auto}
      .fl-mark{min-height:16px;text-align:center;font-weight:700;border-radius:3px;color:#94a3b8}
      .fl-mark--three.fl-mark--on{background:#dbeafe;color:#1e40af}
      .fl-mark--five.fl-mark--on{background:#fce7f3;color:#9d174d}
      .fl-mark--hit{outline:2px solid #f59e0b}
      .fl-num{font-family:monospace;font-size:11px;padding:2px 0;width:100%;text-align:center;border-radius:3px;color:var(--text-muted)}
      .fl-num--done{color:var(--text)}
      .fl-num--current{background:#fef3c7;color:#92400e;font-weight:700;outline:2px solid #f59e0b}
      .fl-summary{display:flex;gap:14px;flex-wrap:wrap;font-size:12px}
      .fl-summary code{font-weight:700}
      .fl-results{display:flex;gap:4px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .fl-chip{padding:3px 7px;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-size:12px;background:var(--surface2)}
      .fl-chip--word{background:#fef9c3;border-color:#eab308;color:#713f12;font-weight:700}
      .fl-chip--new{border:2px solid #f59e0b}
      .fl-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
