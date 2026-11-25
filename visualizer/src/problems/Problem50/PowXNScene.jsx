// Unique scene for Problem 50: the exponent's bits, the squared-power trail and the running result.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PowXNScene({ run, step }) {
  const exponent = Math.abs(run.input.n)
  const bits = exponent === 0 ? [0] : exponent.toString(2).split('').reverse().map(Number)
  const shownResult = Number.isFinite(step.result) ? step.result.toPrecision(10) : String(step.result)

  return <div className="pw-scene">
    <section aria-label="Exponent bits">
      <h4>Bits of |n| = {exponent} (least significant first)</h4>
      <div className="pw-bits">
        {bits.map((bit, index) => {
          const current = step.bitIndex === index && step.phase !== 'done'
          const consumed = index < step.bitIndex || step.phase === 'done'
          return <span key={index}
            className={`pw-bit${current ? ' pw-bit--current' : ''}${consumed ? ' pw-bit--done' : ''}${bit === 1 ? ' pw-bit--one' : ''}`}>
            <b>{bit}</b><small>bit {index}</small>
          </span>
        })}
      </div>
      <p className="pw-note">{step.flipped ? `n is negative: base is 1/x = ${step.base}, exponent is -n = ${exponent}.` : `Base is x = ${step.base}.`}</p>
    </section>

    <section aria-label="Squared powers">
      <h4>Power after each bit (base raised to 2^k)</h4>
      <div className="pw-trail">
        {step.trail.length === 0 ? <span className="pw-empty">no squares yet</span>
          : step.trail.map(entry => <span key={entry.bitIndex} className="pw-chip">
              <code>base^2^{entry.bitIndex + 1}</code> = {Number.isFinite(entry.power) ? entry.power.toPrecision(6) : String(entry.power)}
            </span>)}
      </div>
    </section>

    <section aria-label="Current values">
      <div className="pw-values">
        <span><small>power</small><strong>{Number.isFinite(step.power) ? step.power.toPrecision(6) : String(step.power)}</strong></span>
        <span><small>result</small><strong>{shownResult}</strong></span>
        <span><small>remaining n</small><strong>{step.remaining}</strong></span>
      </div>
    </section>

    <style>{`
      .pw-scene{display:flex;flex-direction:column;gap:12px}
      .pw-scene h4{margin:0 0 6px;font-size:12px}
      .pw-bits,.pw-trail{display:flex;flex-wrap:wrap;gap:6px}
      .pw-bit{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .pw-bit b{font-size:16px}
      .pw-bit small{font-size:10px;color:var(--text-muted)}
      .pw-bit--one{border-color:#0ea5e9}
      .pw-bit--done{opacity:.55}
      .pw-bit--current{border:2px solid #f59e0b;background:#fef3c7;color:#111827}
      .pw-chip{padding:4px 8px;border:1px solid #a855f7;border-radius:999px;font-size:12px;background:#faf5ff;color:#6b21a8}
      .pw-values{display:flex;gap:10px;flex-wrap:wrap}
      .pw-values span{display:flex;flex-direction:column;padding:6px 10px;border:1px solid var(--border);border-radius:6px;min-width:90px}
      .pw-values small{font-size:10px;color:var(--text-muted)}
      .pw-values strong{font-size:15px}
      .pw-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .pw-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
