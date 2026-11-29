// Unique scene for Problem 260: value chips, the XOR accumulator as 32 bits with the
// lowest set bit marked, and the two partition groups. It reads only the frame it is given.
export default function SingleNumberIIIScene({ run, step }) {
  const nums = run.input
  const partitioning = step.phase === 'partition' || step.phase === 'done'
  const bitPosition = step.lowBit == null ? null : Math.log2(step.lowBit >>> 0)
  const bits = (step.xorAll >>> 0).toString(2).padStart(32, '0')
  const shownFrom = step.phase === 'init' ? -1 : step.phase === 'xor' ? step.index : nums.length - 1
  const partitionUpTo = step.phase === 'partition' ? step.index : step.phase === 'done' ? nums.length - 1 : -1

  return <div className="sn-scene">
    <section aria-label="Values">
      <h4>Values (each pair cancels; the two singles remain)</h4>
      <div className="sn-chips">
        {nums.map((value, index) => {
          const current = step.index === index
          const done = index <= shownFrom
          const group = partitioning && index <= partitionUpTo
            ? ((value & step.lowBit) !== 0 ? 'first' : 'second') : null
          return <span key={index} className={`sn-chip${current ? ' sn-chip--current' : ''}${done ? ' sn-chip--seen' : ''}${group ? ` sn-chip--${group}` : ''}`}>{value}</span>
        })}
      </div>
    </section>
    <section aria-label="XOR accumulator">
      <h4>XOR accumulator: {step.xorAll}{step.lowBit != null ? ` · lowest set bit: ${step.lowBit}` : ''}</h4>
      <div className="sn-bits" aria-hidden="true">
        {bits.split('').map((bit, index) => {
          const position = 31 - index
          return <b key={index} className={`${bit === '1' ? 'sn-bit--on' : ''}${position === bitPosition ? ' sn-bit--low' : ''}`}>{bit}</b>
        })}
      </div>
      <p className="sn-note">{bitPosition == null ? 'Lowest set bit not chosen yet.' : `Bit ${bitPosition} (value ${step.lowBit}) is the first position where the two singles differ.`}</p>
    </section>
    <section aria-label="Groups">
      <h4>Groups</h4>
      <div className="sn-groups">
        <div className="sn-group sn-group--first"><strong>first group</strong> XOR = {step.first}</div>
        <div className="sn-group sn-group--second"><strong>second group</strong> XOR = {step.second}</div>
      </div>
    </section>
    {step.output && <p className="sn-result">Unique values: {step.output[0]} and {step.output[1]}</p>}
    <style>{`
      .sn-scene{display:flex;flex-direction:column;gap:12px}
      .sn-scene h4{margin:0 0 6px;font-size:12px}
      .sn-chips{display:flex;flex-wrap:wrap;gap:6px}
      .sn-chip{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
      .sn-chip--seen{background:#f3f4f6;color:#0f172a;}
      .sn-chip--current{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .sn-chip--first{background:#dbeafe;color:#0f172a;}
      .sn-chip--second{background:#fce7f3;color:#0f172a;}
      .sn-bits{display:grid;grid-template-columns:repeat(16,minmax(0,1fr));gap:2px;font-family:monospace;font-size:11px}
      .sn-bits b{text-align:center;font-weight:400;color:var(--text-muted);padding:1px 0}
      .sn-bit--on{color:#111827;font-weight:700}
      .sn-bit--low{outline:2px solid #f59e0b;border-radius:2px}
      .sn-note{margin:4px 0 0;font-size:12px}
      .sn-groups{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .sn-group{padding:8px;border-radius:6px;font-size:12px}
      .sn-group--first{background:#dbeafe;color:#0f172a;}
      .sn-group--second{background:#fce7f3;color:#0f172a;}
      .sn-result{font-weight:700;color:#15803d;margin:0}
    `}</style>
  </div>
}
