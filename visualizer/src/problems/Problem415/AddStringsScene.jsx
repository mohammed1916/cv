// Unique scene for Problem 415: both numbers aligned on the right, the active column, the carry and the answer built so far.
// It reads only the frame it is given, so seeking backward needs no history.
function DigitRow({ label, digits, active, width }) {
  const cells = []
  for (let k = 0; k < width; k++) cells.push(null)
  return <div className="as2-line">
    <span className="as2-label">{label}</span>
    <div className="as2-digits" style={{ gridTemplateColumns: `repeat(${width}, minmax(26px, 1fr))` }}>
      {cells.map((_, column) => {
        const offset = column - (width - digits.length)
        const digit = offset >= 0 ? digits[offset] : ''
        const index = offset >= 0 ? offset : null
        const isActive = index !== null && index === active
        return <div key={column} className={`as2-cell${isActive ? ' as2-cell--active' : ''}${digit === '' ? ' as2-cell--blank' : ''}`}>
          {digit}
        </div>
      })}
    </div>
  </div>
}

export default function AddStringsScene({ run, step }) {
  const [num1, num2] = run.input
  const width = Math.max(num1.length, num2.length) + 1
  const activeI = step.i != null && step.i >= 0 ? step.i : null
  const activeJ = step.j != null && step.j >= 0 ? step.j : null
  return <div className="as2-scene">
    <section aria-label="Addends">
      <h4>Digits aligned on the right (active column highlighted)</h4>
      <DigitRow label="num1" digits={num1} active={activeI} width={width} />
      <DigitRow label="num2" digits={num2} active={activeJ} width={width} />
      <div className="as2-line">
        <span className="as2-label">carry</span>
        <div className="as2-carry" aria-label="carry">{step.carry}</div>
      </div>
    </section>
    {step.a != null && <p className="as2-sum">
      {step.a} + {step.b} + {step.carry} = {step.total}
      {step.digit != null && <> → write <strong>{step.digit}</strong></>}
    </p>}
    <section aria-label="Answer so far">
      <h4>Answer written so far</h4>
      <div className="as2-answer">{step.written === '' ? <span className="as2-empty">empty</span> : step.written.split('').map((digit, index) => <span key={index} className="as2-out">{digit}</span>)}</div>
    </section>
    <style>{`
      .as2-scene{display:flex;flex-direction:column;gap:12px}
      .as2-scene h4{margin:0 0 6px;font-size:12px}
      .as2-line{display:grid;grid-template-columns:52px 1fr;align-items:center;gap:8px;margin-bottom:6px}
      .as2-label{font-size:11px;font-weight:700;color:var(--text-muted);font-family:monospace}
      .as2-digits{display:grid;gap:4px}
      .as2-cell{text-align:center;padding:6px 0;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-weight:700;font-family:monospace}
      .as2-cell--blank{border-style:dashed;background:transparent}
      .as2-cell--active{border:2px solid #6366f1;background:#c7d2fe;color:#312e81}
      .as2-carry{justify-self:start;min-width:32px;padding:4px 10px;border-radius:4px;border:2px solid #f59e0b;background:#fef3c7;color:#92400e;font-weight:700;font-family:monospace}
      .as2-sum{margin:0;padding:6px 10px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);font-size:12px;font-family:monospace}
      .as2-answer{display:flex;gap:4px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:6px;background:#fce7f3;color:#0f172a;}
      .as2-out{padding:6px 9px;border:2px solid #be185d;border-radius:4px;background:#fff;color:#be185d;font-weight:700;font-family:monospace}
      .as2-empty{color:var(--text-muted);font-size:12px;align-self:center}
    `}</style>
  </div>
}
