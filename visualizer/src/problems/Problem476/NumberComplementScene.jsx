// Unique scene for Problem 476: the bits of num, the mask being built over them,
// and the complement once XOR is applied. It reads only the frame it is given.
export default function NumberComplementScene({ run, step }) {
  const width = step.binary.length
  const positions = Array.from({ length: width }, (_, column) => {
    const value = 2 ** (width - 1 - column)
    return { column, value, bit: step.binary[column], covered: (step.mask & value) !== 0 }
  })
  const complement = step.complement ?? null
  const complementBits = complement === null ? null : complement.toString(2).padStart(width, '0')
  const maskBits = step.mask.toString(2).padStart(width, '0')
  return <div className="nc-scene">
    <section aria-label="Bits of num">
      <h4>Bits of {run.input} ({step.binary})</h4>
      <div className="nc-row">
        {positions.map(position => <span key={position.column}
          className={`nc-bit${position.covered ? ' nc-bit--covered' : ''}`}
          title={`2^${Math.log2(position.value)}`}>{position.bit}</span>)}
      </div>
    </section>
    <section aria-label="Mask">
      <h4>Mask so far ({step.mask})</h4>
      <div className="nc-row">
        {positions.map(position => <span key={position.column}
          className={`nc-bit${position.covered ? ' nc-bit--mask' : ''}`}>{maskBits[position.column]}</span>)}
      </div>
      <p className="nc-note">Current bit: <strong>{step.bit}</strong>{step.phase === 'check' && step.bit > run.input ? ' (past num, stop)' : ''}</p>
    </section>
    {complementBits !== null && <section aria-label="Complement">
      <h4>Complement ({complement})</h4>
      <div className="nc-row">
        {complementBits.split('').map((bit, column) => <span key={column} className="nc-bit nc-bit--answer">{bit}</span>)}
      </div>
    </section>}
    <style>{`
      .nc-scene{display:flex;flex-direction:column;gap:14px;padding:12px}
      .nc-scene h4{margin:0 0 6px;font-size:12px}
      .nc-row{display:flex;gap:4px;flex-wrap:wrap}
      .nc-bit{min-width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--border);border-radius:6px;font:700 15px monospace;background:var(--surface2)}
      .nc-bit--covered{border-color:#0ea5e9}
      .nc-bit--mask{background:#dbeafe;color:#1e3a8a;border-color:#2563eb}
      .nc-bit--answer{background:#dcfce7;border-color:#16a34a;color:#14532d}
      .nc-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
