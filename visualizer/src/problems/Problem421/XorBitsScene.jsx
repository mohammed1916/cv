// Unique scene for Problem 421: the numbers as bit rows, the bit being decided highlighted,
// the candidate answer, and the witness pair whose XOR keeps the bit. Reads only the step it is given.
// Visual limit: only the first 12 numbers are drawn as bit rows; the answer uses all of them.
const SHOWN = 12

function bits(value) {
  return value.toString(2).padStart(8, '0')
}

// Bits 30 down to 0, the order the algorithm decides them.
const shownBits = Array.from({ length: 31 }, (_, index) => 30 - index)

export default function XorBitsScene({ run, step }) {
  const nums = run.input
  const focus = step.bit
  const binary = value => (value === null ? '' : value.toString(2))

  return <div className="xb-scene">
    <section aria-label="Numbers in binary">
      <h4>Numbers in binary, bit {focus ?? '-'} highlighted{nums.length > SHOWN ? ` (first ${SHOWN} of ${nums.length} shown)` : ''}</h4>
      <div className="xb-table" role="table">
        {nums.slice(0, SHOWN).map((value, row) => <div key={row} className="xb-row" role="row">
          <span className="xb-value" role="cell">{value}</span>
          <span className="xb-bits" role="cell">
            {shownBits.map(bit => {
              const digit = (value >> bit) & 1
              const isFocus = focus === bit
              const isWitness = step.witness && (step.witness.a === value || step.witness.b === value)
              return <b key={bit} className={`xb-bit${isFocus ? ' xb-bit--focus' : ''}${isWitness ? ' xb-bit--witness' : ''}`}>{digit}</b>
            })}
          </span>
        </div>)}
      </div>
    </section>
    <section aria-label="Candidate and best">
      <h4>Best so far: {step.best} <small>({binary(step.best)})</small></h4>
      {step.candidate !== null && <p>Candidate: {step.candidate} <small>({binary(step.candidate)})</small></p>}
      <p>Distinct prefixes at bit {focus ?? '-'}: {step.prefixCount}</p>
    </section>
    <section aria-label="Witness pair">
      <h4>Pair that keeps the bit</h4>
      {step.witness
        ? <p>{step.witness.a} XOR {step.witness.b} = {step.witness.a ^ step.witness.b} <small>({bits(step.witness.a ^ step.witness.b)})</small></p>
        : <p className="xb-muted">{step.phase === 'skip' ? 'No pair: this bit stays 0.' : 'Not checked yet.'}</p>}
    </section>
    <style>{`
      .xb-scene{display:flex;flex-direction:column;gap:12px}
      .xb-scene h4{margin:0 0 6px;font-size:12px}
      .xb-scene p{margin:4px 0;font-size:12px}
      .xb-scene small{font-weight:400;color:var(--text-muted);font-family:monospace}
      .xb-table{display:flex;flex-direction:column;gap:3px;overflow-x:auto}
      .xb-row{display:flex;align-items:center;gap:8px}
      .xb-value{min-width:70px;text-align:right;font-family:monospace;font-size:12px;font-weight:700}
      .xb-bits{display:flex;gap:2px;font-family:monospace}
      .xb-bit{width:14px;text-align:center;border:1px solid var(--border);border-radius:3px;font-size:11px;font-weight:600}
      .xb-bit--focus{background:#e0e7ff;border-color:#4338ca;color:#312e81}
      .xb-bit--witness{background:#dcfce7;border-color:#15803d;color:#0f172a;}
      .xb-muted{color:var(--text-muted)}
    `}</style>
  </div>
}
