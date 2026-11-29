// Unique scene for Problem 190: the remaining bits of n and the growing reversed result, as 32-bit rows.
// Bit positions run 31 (left) to 0 (right); the lowest bit of n is the one being taken.
const toBits = value => (value >>> 0).toString(2).padStart(32, '0')

function BitRow({ label, bits, highlight }) {
  return <div className="rb-row">
    <div className="rb-label">{label}</div>
    <div className="rb-bits" aria-label={`${label} bits`}>
      {bits.split('').map((bit, index) => {
        const position = 31 - index
        const isMarked = highlight === position
        return <span key={position} className={`rb-bit${bit === '1' ? ' rb-bit--one' : ''}${isMarked ? ' rb-bit--take' : ''}`}>{bit}</span>
      })}
    </div>
  </div>
}

export default function ReverseBitsScene({ run, step }) {
  // During take-bit, the marked bit of n is its lowest bit and the marked result bit is the newly appended one.
  const marked = step.phase === 'take-bit' ? 0 : null
  return <div className="rb-scene">
    <BitRow label="n (lowest bit on the right)" bits={toBits(step.n)} highlight={marked} />
    <BitRow label="result (new bit appended on the right)" bits={toBits(step.result)} highlight={marked} />
    <div className="rb-positions"><span>31 (MSB)</span><span>0 (LSB)</span></div>
    <p className="rb-note">
      {step.phase === 'done' ? `Done after 32 steps: result ${step.result}.`
        : step.phase === 'init' ? `Input ${run.input} as 32 bits, result still 0.`
          : `Iteration ${step.i + 1} of 32: ${step.phase === 'take-bit' ? `bit ${step.bit} of n is appended to the result` : 'n shifts right by one'}.`}
    </p>
    <style>{`
      .rb-scene{display:flex;flex-direction:column;gap:10px}
      .rb-row{display:flex;flex-direction:column;gap:4px}
      .rb-label{font-size:12px;font-weight:600;color:var(--text)}
      .rb-bits{display:grid;grid-template-columns:repeat(32,minmax(0,1fr));gap:2px;font-family:monospace}
      .rb-bit{display:flex;align-items:center;justify-content:center;height:24px;border:1px solid var(--border);border-radius:3px;background:#f3f4f6;color:#6b7280;font-size:11px}
      .rb-bit--one{background:#dbeafe;color:#1e3a8a;font-weight:700}
      .rb-bit--take{outline:2px solid #f59e0b;background:#fde68a;color:#0f172a;}
      .rb-bit--new{outline:2px solid #22c55e}
      .rb-positions{display:flex;justify-content:space-between;font-size:10px;color:var(--text-muted)}
      .rb-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
