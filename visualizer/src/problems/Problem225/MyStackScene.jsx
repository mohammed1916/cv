// Unique scene for Problem 225: two FIFO lanes. q1 is the stack (its front is the top) and q2 is the scratch queue.
// It reads only the frame it is given, so seeking backward needs no history.
function describeCall(op) {
  if (!op) return ''
  return op[0] === 'push' ? `push(${op[1]})` : `${op[0]}()`
}

function Lane({ label, items, tone }) {
  return <section aria-label={label}>
    <h4>{label}</h4>
    <div className={`ms-lane ms-lane--${tone}`}>
      {items.length === 0 ? <span className="ms-empty">empty</span>
        : items.map((value, index) => <span key={`${index}-${value}`} className="ms-item">
          {value}
          {index === 0 && <small>front</small>}
          {index === items.length - 1 && items.length > 1 && <small>back</small>}
        </span>)}
    </div>
  </section>
}

export default function MyStackScene({ run, step }) {
  const calls = run.input
  const current = step.call >= 0 && step.call < calls.length ? calls[step.call] : null
  const status = step.call < 0 ? 'Before the first call'
    : current ? `Call ${step.call + 1} of ${calls.length}: ${describeCall(current)}`
      : 'All calls complete'
  return <div className="ms-scene">
    <p className="ms-status" role="status">{status}</p>
    <div className="ms-lanes">
      <Lane label="q1: the stack (front = top)" items={step.q1} tone="stack" />
      <Lane label="q2: scratch queue" items={step.q2} tone="scratch" />
    </div>
    <section aria-label="Outputs so far">
      <h4>Outputs so far</h4>
      <div className="ms-outputs">
        {calls.slice(0, step.outputs.length).map((op, index) => <span key={index} className={index === step.call ? 'ms-output ms-output--new' : 'ms-output'}>
          {describeCall(op)} → {step.outputs[index] === null ? 'void' : String(step.outputs[index])}
        </span>)}
        {step.outputs.length === 0 && <span className="ms-empty">no calls yet</span>}
      </div>
    </section>
    <style>{`
      .ms-scene{display:flex;flex-direction:column;gap:12px}
      .ms-scene h4{margin:0 0 6px;font-size:12px}
      .ms-status{margin:0;font-size:13px;font-weight:700}
      .ms-lanes{display:flex;flex-direction:column;gap:10px}
      .ms-lane{display:flex;gap:6px;flex-wrap:wrap;min-height:44px;padding:8px;border-radius:6px;background:var(--surface)}
      .ms-lane--stack{border:1px solid #0ea5e9}
      .ms-lane--scratch{border:1px dashed #94a3b8}
      .ms-item{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:6px 8px;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-weight:700;font-size:13px}
      .ms-lane--scratch .ms-item{background:#f3f4f6;color:#111827}
      .ms-item small{position:absolute;bottom:-14px;left:0;right:0;text-align:center;font-size:10px;color:var(--text-muted);font-weight:400}
      .ms-outputs{display:flex;gap:6px;flex-wrap:wrap}
      .ms-output{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .ms-output--new{border:2px solid #22c55e;background:#f0fdf4;color:#0f172a;}
      .ms-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
