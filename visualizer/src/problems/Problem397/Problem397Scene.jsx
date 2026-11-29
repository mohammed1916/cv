// Unique scene for Problem 397: the current value in binary with its low two bits marked,
// the decision for odd values, and the path of values reached so far. It reads only the frame it is given.
export default function Problem397Scene({ run, step }) {
  const bits = step.bits
  const lowTwo = bits.length >= 2 ? bits.slice(-2) : bits
  const decision = step.choice === 'halve' ? 'Even: halve'
    : step.choice === 'subtract' ? 'Odd: subtract 1'
    : step.choice === 'add' ? 'Odd: add 1'
    : step.phase === 'done' ? 'Finished' : 'Waiting for a decision'
  return <div className="ir-scene">
    <section aria-label="Current value">
      <h4>Current n (input {run.input})</h4>
      <div className="ir-current">
        <strong>{step.n}</strong>
        <span className="ir-bits" aria-label={`binary ${bits}`}>
          {[...bits].map((bit, index) => <b key={index} className={index >= bits.length - 2 ? 'ir-bit--low' : ''}>{bit}</b>)}
        </span>
        <span className="ir-mod">n mod 4 = {step.mod4} (low bits {lowTwo})</span>
      </div>
    </section>
    <section aria-label="Decision">
      <h4>Decision</h4>
      <div className="ir-decision">{decision}</div>
      {step.minusOption !== null && <div className="ir-options">
        <span className={step.choice === 'subtract' ? 'ir-option ir-option--chosen' : 'ir-option'}>n − 1 = {step.minusOption}</span>
        <span className={step.choice === 'add' ? 'ir-option ir-option--chosen' : 'ir-option'}>n + 1 = {step.plusOption}</span>
      </div>}
    </section>
    <section aria-label="Counters">
      <div className="ir-counters">
        <div><span>Steps</span><strong>{step.steps}</strong></div>
        <div><span>Target</span><strong>1</strong></div>
      </div>
    </section>
    <section aria-label="Path of values">
      <h4>Path</h4>
      <div className="ir-path">
        {step.path.map((value, index) => <span key={index} className={index === step.path.length - 1 ? 'ir-value ir-value--now' : 'ir-value'}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .ir-scene{display:flex;flex-direction:column;gap:12px}
      .ir-scene h4{margin:0 0 6px;font-size:12px}
      .ir-current{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:8px;background:var(--surface2);border:1px solid var(--border)}
      .ir-current strong{font-size:24px}
      .ir-bits{display:flex;gap:2px;flex-wrap:wrap;font:700 12px monospace}
      .ir-bits b{min-width:14px;text-align:center;border-radius:3px;background:#f3f4f6;color:#111827}
      .ir-bits b.ir-bit--low{background:#fbbf24;color:#0f172a;}
      .ir-mod{font-size:12px}
      .ir-decision{padding:8px;border-radius:6px;background:#dbeafe;color:#111827;font-weight:600;font-size:13px}
      .ir-options{display:flex;gap:6px;margin-top:6px;font:12px monospace}
      .ir-option{padding:4px 8px;border-radius:4px;border:1px solid var(--border)}
      .ir-option--chosen{background:#dcfce7;border:2px solid #22c55e;color:#0f172a;}
      .ir-counters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      .ir-counters div{display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:6px;border:1px solid var(--border);font-size:12px}
      .ir-counters strong{font-size:18px}
      .ir-path{display:flex;gap:6px;flex-wrap:wrap}
      .ir-value{padding:4px 8px;border-radius:4px;border:1px solid var(--border);font:12px monospace;background:var(--surface)}
      .ir-value--now{border:2px solid #3b82f6;background:#dbeafe;color:#111827}
    `}</style>
  </div>
}
