// Unique scene for Problem 171: the title as letter tiles with a pointer on the letter being read,
// the place values of each position, and the running result. It reads only the frame it is given.
export default function ExcelSheetColumnNumberScene({ run, step }) {
  const title = run.input
  const current = step.index
  const places = title.split('').map((_, index) => title.length - index - 1)
  return <div className="ecn-scene">
    <section aria-label="Title letters">
      <h4>Title, read left to right</h4>
      <div className="ecn-tiles">
        {title.split('').map((letter, index) => <div key={index} className={`ecn-tile${current === index ? ' ecn-tile--current' : ''}`}>
          <strong>{letter}</strong>
          <small>{step.phase === 'done' || index < (current ?? -1) ? 'done' : current === index ? 'reading' : 'waiting'}</small>
        </div>)}
      </div>
    </section>
    <section aria-label="Place values">
      <h4>Each letter is worth its value times 26 to the power of its place</h4>
      <div className="ecn-places">
        {places.map((power, index) => <div key={index} className={`ecn-place${current === index ? ' ecn-place--current' : ''}`}>
          <span>26<sup>{power}</sup></span>
        </div>)}
      </div>
    </section>
    <section aria-label="Running result">
      <h4>Running result</h4>
      <p className="ecn-big">{step.result}</p>
      {step.value !== null && step.index !== null && step.phase !== 'read'
        ? <p className="ecn-note">{step.phase === 'update' ? `${step.before} × 26 + ${step.value} = ${step.result}` : `'${step.letter}' has value ${step.value}`}</p>
        : <p className="ecn-note">{step.phase === 'done' ? `Column number ${run.result}` : 'Start with 0.'}</p>}
    </section>
    <style>{`
      .ecn-scene{display:flex;flex-direction:column;gap:12px}
      .ecn-scene h4{margin:0 0 6px;font-size:12px}
      .ecn-tiles,.ecn-places{display:flex;gap:6px;flex-wrap:wrap}
      .ecn-tile{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .ecn-tile strong{font-size:18px}
      .ecn-tile small{font-size:10px;color:var(--text-muted)}
      .ecn-tile--current{background:#fbbf24;border-color:#b45309;color:#111827}
      .ecn-tile--current small{color:#111827}
      .ecn-place{padding:4px 8px;border-radius:4px;background:var(--surface);font-size:12px;font-variant-numeric:tabular-nums}
      .ecn-place--current{outline:2px solid #0ea5e9}
      .ecn-big{margin:0;font-size:28px;font-weight:700;font-variant-numeric:tabular-nums}
      .ecn-note{margin:4px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
