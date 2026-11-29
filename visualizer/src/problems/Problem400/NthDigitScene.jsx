// Unique scene for Problem 400: the ladder of digit-length blocks (skipped blocks, current block),
// the remaining offset n, and the concatenated numbers around the target digit.
// It reads only the frame it is given.
const LADDER_ROWS = 10

export default function NthDigitScene({ run, step }) {
  const rows = Array.from({ length: LADDER_ROWS }, (_, i) => {
    const digits = i + 1
    const low = 10 ** (digits - 1)
    const high = 10 ** digits - 1
    return { digits, low, high, total: 9 * low * digits }
  })
  const windowNumbers = step.num === null ? [] : [step.num - 1, step.num, step.num + 1].filter(value => value >= 1)
  return <div className="nd-scene">
    <section aria-label="Digit-length blocks">
      <h4>Blocks of numbers by digit length</h4>
      <table className="nd-ladder">
        <thead><tr><th>length</th><th>numbers</th><th>digits in block</th><th>state</th></tr></thead>
        <tbody>
          {rows.map(row => {
            const current = row.digits === step.length
            const skippedBlock = row.digits < step.length
            return <tr key={row.digits} className={current ? 'nd-row--current' : skippedBlock ? 'nd-row--skipped' : ''}>
              <td>{row.digits}</td>
              <td>{row.low}–{row.high}</td>
              <td>{row.total.toLocaleString('en-US')}</td>
              <td>{current ? 'current block' : skippedBlock ? 'skipped' : 'later'}</td>
            </tr>
          })}
        </tbody>
      </table>
    </section>
    <section aria-label="Offset state">
      <div className="nd-stats">
        <span>n left = <b>{step.n}</b></span>
        <span>digits skipped = <b>{step.skipped.toLocaleString('en-US')}</b></span>
        <span>length = <b>{step.length}</b>, count = <b>{step.count.toLocaleString('en-US')}</b>, start = <b>{step.start.toLocaleString('en-US')}</b></span>
      </div>
    </section>
    {step.num !== null && <section aria-label="Target number">
      <h4>Concatenated text around the target number</h4>
      <div className="nd-window">
        {windowNumbers.map(value => <span key={value} className={value === step.num ? 'nd-number nd-number--target' : 'nd-number'}>
          {[...String(value)].map((digit, index) => <b key={index} className={value === step.num && index === step.index ? 'nd-digit nd-digit--target' : 'nd-digit'}>{digit}</b>)}
        </span>)}
      </div>
      <p className="nd-note">Highlighted digit: position {step.index} (0-based) inside {step.num}{step.digit !== null ? `, which is ${step.digit}` : ''}.</p>
    </section>}
    <style>{`
      .nd-scene{display:flex;flex-direction:column;gap:12px}
      .nd-scene h4{margin:0 0 6px;font-size:12px}
      .nd-ladder{width:100%;border-collapse:collapse;font-size:12px}
      .nd-ladder th,.nd-ladder td{padding:4px 6px;border-bottom:1px solid var(--border);text-align:left}
      .nd-row--current td{background:#fef3c7;font-weight:700;color:#0f172a;}
      .nd-row--skipped td{color:var(--text-muted);text-decoration:line-through}
      .nd-stats{display:flex;gap:14px;flex-wrap:wrap;font-size:13px}
      .nd-window{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
      .nd-number{display:inline-flex;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-family:monospace}
      .nd-number--target{border-color:#f59e0b}
      .nd-digit{padding:2px 4px;border-radius:3px}
      .nd-digit--target{background:#f59e0b;color:#111827;font-weight:700}
      .nd-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
