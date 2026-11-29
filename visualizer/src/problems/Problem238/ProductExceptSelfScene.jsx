// Unique visual for Problem 238: the input strip, the output being built, and the running prefix and suffix products.
// Each pass and index is also written out as text, not only shown by colour.
export default function ProductExceptSelfScene({ step }) {
  const passLabel = { none: 'Setup', left: 'Left pass (prefix)', right: 'Right pass (suffix)', done: 'Finished' }[step.pass] ?? step.pass
  return (
    <div className="prod-scene">
      <p className="prod-pass">{passLabel}</p>
      <section aria-label="Input numbers">
        <h4>nums</h4>
        <div className="prod-row">
          {step.nums.map((value, index) => (
            <div key={index} className={`prod-cell${index === step.activeIdx ? ' is-active' : ''}`}>
              <span className="prod-value">{value}</span>
              <small>{index}</small>
            </div>
          ))}
        </div>
      </section>
      <section aria-label="Output array">
        <h4>output</h4>
        <div className="prod-row">
          {step.output.map((value, index) => (
            <div key={index} className={`prod-cell${index === step.activeIdx ? ' is-active' : ''}`}>
              <span className="prod-value prod-output">{value}</span>
              <small>{index}</small>
            </div>
          ))}
        </div>
      </section>
      <div className="prod-running">
        <span>prefix = <strong>{step.prefix}</strong></span>
        <span>suffix = <strong>{step.suffix}</strong></span>
        {step.activeIdx !== null && <span>index = <strong>{step.activeIdx}</strong></span>}
      </div>
      <p className="prod-message">{step.message}</p>

      <style>{`
        .prod-scene{display:flex;flex-direction:column;gap:10px}
        .prod-scene h4{margin:0 0 4px;font-size:12px}
        .prod-pass{margin:0;font-size:12px;font-weight:700;color:#0369a1}
        .prod-row{display:flex;gap:6px;flex-wrap:wrap}
        .prod-cell{display:flex;flex-direction:column;align-items:center;gap:2px}
        .prod-cell small{font-size:10px;color:var(--text-muted)}
        .prod-value{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:36px;padding:0 6px;border:1px solid var(--border);border-radius:6px;font-weight:700;background:var(--surface);box-sizing:border-box}
        .prod-output{background:#f0fdf4;border-color:#86efac;color:#0f172a;}
        .prod-cell.is-active .prod-value{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
        .prod-running{display:flex;gap:12px;flex-wrap:wrap;font-size:12px}
        .prod-message{margin:0;padding:8px;border-radius:6px;background:var(--surface);border:1px solid var(--border);font-size:12px}
      `}</style>
    </div>
  )
}
