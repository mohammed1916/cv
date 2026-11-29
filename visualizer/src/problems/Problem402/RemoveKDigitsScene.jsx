import StackOperationView from '../../components/shared/StackOperationView'

// Unique scene for Problem 402: the digit string with the current digit, the monotonic stack,
// the removals still available, and the digit just popped. Reads only the frame it is given.
export default function RemoveKDigitsScene({ run, step }) {
  const digits = [...run.input.num]
  const settled = step.phase === 'trim_end' || step.phase === 'trim_zeros' || step.phase === 'done'
  return <div className="rk-scene">
    <section aria-label="Digits">
      <h4>num = {run.input.num}</h4>
      <div className="rk-digits">
        {digits.map((digit, index) => {
          const current = step.index === index
          const kept = index < step.index || step.index === null && settled
          return <div key={index} className={`rk-digit${current ? ' rk-digit--current' : ''}${settled ? ' rk-digit--settled' : ''}${kept && !current ? ' rk-digit--read' : ''}`}>
            {digit}
          </div>
        })}
      </div>
    </section>
    <StackOperationView label="Stack (bottom to top)" items={step.stack} popped={step.removed !== null ? [{ name: 'top', value: step.removed }] : []} emptyText="empty" />
    <section aria-label="Counters">
      <div className="rk-stats">
        <span>removals left k = <b>{step.remaining}</b></span>
        <span>current digit = <b>{step.digit ?? '-'}</b></span>
        {step.text !== null && <span>stack text = <b>{step.text}</b></span>}
      </div>
    </section>
    <style>{`
      .rk-scene{display:flex;flex-direction:column;gap:12px}
      .rk-scene h4{margin:0 0 6px;font-size:12px}
      .rk-digits{display:flex;gap:4px;flex-wrap:wrap}
      .rk-digit{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:5px;font-weight:700;font-size:13px}
      .rk-digit--read{background:#ede9fe;color:#0f172a;}
      .rk-digit--current{background:#a78bfa;color:#111827;border:2px solid #7c3aed}
      .rk-digit--settled{opacity:.6}
      .rk-stats{display:flex;gap:14px;flex-wrap:wrap;font-size:13px}
    `}</style>
  </div>
}
