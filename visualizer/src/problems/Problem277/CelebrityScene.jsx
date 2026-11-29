// Unique scene for Problem 277: the knows matrix with the calls made in this frame highlighted.
// Row = person a, column = person b, and a cell shows knows(a, b). Visual limit: the grid is drawn for n <= 12;
// larger graphs show the candidate's row and column only.
export default function CelebrityScene({ run, step }) {
  const matrix = run.input
  const n = matrix.length
  const drawGrid = n <= 12
  const asked = new Map(step.asked.map(call => [`${call.a},${call.b}`, call.answer]))
  const cellClass = (a, b) => {
    const classes = ['cel-cell']
    if (a === step.candidate && b === step.candidate) classes.push('cel-cell--self')
    if (asked.has(`${a},${b}`)) classes.push('cel-cell--asked')
    return classes.join(' ')
  }
  const people = Array.from({ length: n }, (_, index) => index)
  const visibleCols = drawGrid ? people : people.filter(index => index === step.candidate || index === step.person)

  return <div className="cel-scene">
    <section aria-label="Knows matrix">
      <h4>knows(row, column) — {n} people, {step.calls} calls so far</h4>
      {!drawGrid && <p className="cel-note">Too many people to draw the full grid; showing the candidate and checked person.</p>}
      <div className="cel-grid" style={{ gridTemplateColumns: `auto repeat(${visibleCols.length}, 32px)` }}>
        <span />
        {visibleCols.map(col => <span key={`h${col}`} className={`cel-head${col === step.candidate ? ' cel-head--cand' : ''}`}>{col}</span>)}
        {people.filter(row => drawGrid || row === step.candidate || row === step.person).map(row => (
          <Row key={row} row={row} cols={visibleCols} matrix={matrix} cellClass={cellClass} candidate={step.candidate} />
        ))}
      </div>
    </section>
    <section aria-label="Candidate">
      <h4>Candidate</h4>
      <p className="cel-status">
        {step.candidate === null ? '—' : <>candidate <b>{step.candidate}</b>{step.person !== null && <> · person <b>{step.person}</b></>}</>}
      </p>
      {step.asked.length > 0 && <ul className="cel-asked">
        {step.asked.map(call => <li key={`${call.a}-${call.b}`}>knows({call.a}, {call.b}) = <b>{call.answer ? 'true' : 'false'}</b></li>)}
      </ul>}
      {step.output !== null && <p className="cel-answer">Answer: {step.output}</p>}
    </section>
    <style>{`
      .cel-scene{display:flex;flex-direction:column;gap:12px}
      .cel-scene h4{margin:0 0 6px;font-size:12px}
      .cel-grid{display:grid;gap:3px;align-items:center;font-size:12px;width:max-content;max-width:100%;overflow:auto}
      .cel-head{text-align:center;color:var(--text-muted)}
      .cel-head--cand{color:#047857;font-weight:700}
      .cel-cell{height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface)}
      .cel-cell--asked{border:2px solid #f59e0b;background:#fef3c7;font-weight:700;color:#0f172a;}
      .cel-cell--self{outline:2px dashed #10b981}
      .cel-rowhead{text-align:right;padding-right:6px;color:var(--text-muted)}
      .cel-status,.cel-answer,.cel-note{margin:0;font-size:12px}
      .cel-answer{font-weight:700}
      .cel-asked{margin:0;padding-left:18px;font-size:12px}
    `}</style>
  </div>
}

function Row({ row, cols, matrix, cellClass, candidate }) {
  return <>
    <span className={`cel-rowhead${row === candidate ? ' cel-head--cand' : ''}`}>{row}</span>
    {cols.map(col => <span key={`${row}-${col}`} className={cellClass(row, col)}>{row === col ? '·' : matrix[row][col]}</span>)}
  </>
}
