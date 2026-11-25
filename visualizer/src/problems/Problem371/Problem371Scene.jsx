// Unique scene for Problem 371: the 32-bit patterns of the working values (a, b, partial sum, carry)
// shown side by side, with the carry round count. It reads only the frame it is given.
const bits = value => (value === null || value === undefined ? null : (value >>> 0).toString(2).padStart(32, '0'))

export default function Problem371Scene({ run, step }) {
  const rows = [
    { label: 'a (value)', value: step.x, pattern: bits(step.x) },
    { label: 'b (carry in)', value: step.y, pattern: bits(step.y) },
    { label: 'partial = a XOR b', value: step.partial, pattern: bits(step.partial) },
    { label: 'carry = (a AND b) << 1', value: step.carry, pattern: bits(step.carry) },
  ].filter(row => row.value !== null && row.value !== undefined)
  return <div className="p371-scene">
    <p className="p371-round">Round {step.round} · a + b = {run.input.a} + {run.input.b}</p>
    <div className="p371-rows">
      {rows.map(row => <div key={row.label} className="p371-row">
        <span className="p371-label">{row.label}</span>
        <code className="p371-bits" aria-label={`${row.label} bits`}>{row.pattern.split('').map((bit, index) => <span key={index} className={bit === '1' ? 'p371-bit p371-bit--on' : 'p371-bit'}>{bit}</span>)}</code>
        <b className="p371-value">{row.value}</b>
      </div>)}
    </div>
    {step.result !== null && step.result !== undefined && <p className="p371-result">Sum: {step.result}</p>}
    <style>{`
      .p371-scene{display:flex;flex-direction:column;gap:12px}
      .p371-round{margin:0;font-size:12px;color:var(--text-muted)}
      .p371-rows{display:flex;flex-direction:column;gap:8px;overflow-x:auto}
      .p371-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px}
      .p371-label{min-width:150px;color:var(--text-muted)}
      .p371-bits{font-family:monospace;display:inline-flex;gap:1px;flex-wrap:nowrap}
      .p371-bit{width:9px;text-align:center;color:var(--text-muted)}
      .p371-bit--on{color:#1d4ed8;font-weight:700}
      .p371-value{font-family:monospace;min-width:48px}
      .p371-result{margin:0;font-weight:700;color:#15803d}
    `}</style>
  </div>
}
