// Unique scene for Problem 191: the 32 bits of n, the lowest set bit being cleared, and the running count.
// Bit positions run 31 (left) to 0 (right).
const toBits = value => (value >>> 0).toString(2).padStart(32, '0')

export default function NumberOf1BitsScene({ run, step }) {
  const before = step.before ?? step.n
  const beforeBits = toBits(before).split('')
  const afterBits = toBits(step.n).split('')
  const clearing = step.phase === 'clear' || step.phase === 'count'
  return <div className="nb-scene">
    <section aria-label="Bits of n">
      <h4>{clearing ? 'n before (lowest set bit marked)' : 'n'}</h4>
      <div className="nb-bits">
        {beforeBits.map((bit, index) => {
          const position = 31 - index
          const cleared = clearing && step.cleared === position
          return <span key={position} className={`nb-bit${bit === '1' ? ' nb-bit--one' : ''}${cleared ? ' nb-bit--cleared' : ''}`}>{bit}</span>
        })}
      </div>
      {clearing && <>
        <h4>n after n AND (n - 1)</h4>
        <div className="nb-bits">
          {afterBits.map((bit, index) => <span key={index} className={`nb-bit${bit === '1' ? ' nb-bit--one' : ''}`}>{bit}</span>)}
        </div>
      </>}
      <div className="nb-positions"><span>bit 31</span><span>bit 0</span></div>
    </section>
    <section aria-label="Count">
      <h4>count</h4>
      <div className="nb-count">{step.count}</div>
    </section>
    <p className="nb-note">
      {step.phase === 'clear' ? `Clearing bit ${step.cleared} removes one set bit.`
        : step.phase === 'count' ? 'That set bit is now counted.'
          : step.phase === 'done' ? `Done: n = 0, so ${step.count} set bit(s) were cleared.`
            : `Start with n = ${run.input}. Each clear removes the lowest set bit.`}
    </p>
    <style>{`
      .nb-scene{display:flex;flex-direction:column;gap:10px}
      .nb-scene h4{margin:0 0 4px;font-size:12px}
      .nb-bits{display:grid;grid-template-columns:repeat(32,minmax(0,1fr));gap:2px;font-family:monospace}
      .nb-bit{display:flex;align-items:center;justify-content:center;height:24px;border:1px solid var(--border);border-radius:3px;background:#f3f4f6;color:#6b7280;font-size:11px}
      .nb-bit--one{background:#dbeafe;color:#1e3a8a;font-weight:700}
      .nb-bit--cleared{background:#fecaca;color:#991b1b;text-decoration:line-through;outline:2px solid #ef4444}
      .nb-positions{display:flex;justify-content:space-between;font-size:10px;color:var(--text-muted);margin-top:2px}
      .nb-count{font-size:22px;font-weight:700;color:#15803d}
      .nb-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
