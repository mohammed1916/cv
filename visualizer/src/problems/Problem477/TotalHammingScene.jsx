// Unique scene for Problem 477: every number in binary, the current bit column,
// and the ones × zeros pairs that the column adds to the total.
// It reads only the frame it is given; no hooks and no playback state.
export default function TotalHammingScene({ run, step }) {
  const nums = run.input
  const bit = step.bit
  const column = step.column
  const showAll = nums.length <= 16
  // Align every row to the widest value so one bit position lines up vertically.
  const width = Math.max(1, ...nums.map(value => value.toString(2).length))
  return <div className="th-scene">
    <p className="th-message">{step.message}</p>
    <section aria-label="Numbers in binary">
      <h4>Numbers ({nums.length})</h4>
      <div className="th-grid">
        {(showAll ? nums : nums.slice(0, 16)).map((value, index) => {
          const digits = value.toString(2).padStart(width, '0')
          return <div key={index} className="th-row">
            <span className="th-value">{value}</span>
            <span className="th-bits">{[...digits].map((digit, position) => {
              const place = width - 1 - position
              const current = bit !== null && place === bit
              return <b key={position} className={`th-bit${current ? ' th-bit--current' : ''}${digit === '1' ? ' th-bit--one' : ''}`}>{digit}</b>
            })}</span>
            {column && <span className="th-column">{column[index]}</span>}
          </div>
        })}
        {!showAll && <p className="th-note">Showing the first 16 of {nums.length} numbers.</p>}
      </div>
    </section>
    {bit !== null && <section aria-label="Current column">
      <h4>Bit {bit}: ones {step.ones ?? '?'}, zeros {step.zeros ?? '?'}</h4>
      {step.contribution !== undefined && step.contribution !== null && <p className="th-note">
        Pairs that differ at this bit: {step.ones} × {step.zeros} = <strong>{step.contribution}</strong>
      </p>}
    </section>}
    <section aria-label="Running total">
      <h4>Running total</h4>
      <div className="th-total">{step.total}</div>
    </section>
    <style>{`
      .th-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .th-scene h4{margin:0 0 6px;font-size:12px}
      .th-message{margin:0;font-size:12px;color:var(--text-muted)}
      .th-grid{display:flex;flex-direction:column;gap:4px}
      .th-row{display:flex;align-items:center;gap:8px;font-size:12px}
      .th-value{min-width:52px;font-weight:700;text-align:right}
      .th-bits{display:flex;gap:1px;font:600 11px monospace}
      .th-bit{width:14px;height:18px;display:inline-flex;align-items:center;justify-content:center;border-radius:3px;background:var(--surface2);color:var(--text-muted)}
      .th-bit--one{background:#dcfce7;color:#166534}
      .th-bit--current{outline:2px solid #f59e0b;font-weight:700}
      .th-column{min-width:28px;text-align:center;font-weight:700;color:#1e40af}
      .th-total{font:700 20px monospace;color:#7c3aed}
      .th-note{margin:4px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
