// Unique scene for Problem 486: the number row with the active interval, a triangular
// table of solved intervals (the memo), and the recursion path being decided.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PredictWinnerScene({ run, step }) {
  const nums = run.input
  const n = nums.length
  const solved = new Map(step.memo.map(entry => [`${entry.i},${entry.j}`, entry.value]))
  const inside = index => step.i !== null && index >= step.i && index <= step.j
  const isEnd = index => step.i !== null && (index === step.i || index === step.j)

  return <div className="pw-scene">
    <section aria-label="Number row">
      <h4>Numbers (the mover takes one end)</h4>
      <div className="pw-row">
        {nums.map((value, index) => <div key={index}
          className={`pw-num${isEnd(index) ? ' pw-num--end' : inside(index) ? ' pw-num--in' : ''}`}>
          <small>{index}</small><strong>{value}</strong>
        </div>)}
      </div>
    </section>

    <section aria-label="Solved intervals">
      <h4>Interval table: gain for interval (i, j), {solved.size} solved</h4>
      <div className="pw-table" style={{ gridTemplateColumns: `auto repeat(${n}, minmax(26px, 1fr))` }}>
        <span />
        {nums.map((_, column) => <span key={`h${column}`} className="pw-head">j{column}</span>)}
        {nums.map((_, row) => <div key={`row-${row}`} style={{ display: 'contents' }}>
          <span className="pw-head">i{row}</span>
          {nums.map((_, column) => {
            const key = `${row},${column}`
            const current = step.i === row && step.j === column
            const value = solved.get(key)
            const valid = column >= row
            return <span key={key}
              className={`pw-cell${!valid ? ' pw-cell--off' : ''}${current ? ' pw-cell--current' : ''}${value !== undefined ? ' pw-cell--solved' : ''}`}>
              {valid && value !== undefined ? value : ''}
            </span>
          })}
        </div>)}
      </div>
    </section>

    <section aria-label="Recursion path">
      <h4>Calls in progress</h4>
      <div className="pw-stack">
        {step.stack.length === 0 ? <span className="pw-empty">none</span>
          : step.stack.map((entry, index) => <span key={`${index}-${entry.i}-${entry.j}`} className="pw-call">
            gain({entry.i}, {entry.j})
          </span>)}
      </div>
    </section>

    <section aria-label="Current options">
      <h4>Options at this interval</h4>
      <p className="pw-options">
        {step.takeLeft === null ? 'not computed yet' : `take left = ${step.takeLeft}`}
        {' · '}
        {step.takeRight === null ? 'not computed yet' : `take right = ${step.takeRight}`}
      </p>
    </section>

    {step.winner !== null && <div className={`pw-winner${step.winner ? ' pw-winner--yes' : ' pw-winner--no'}`}>
      {step.winner ? 'Player 1 can win (or tie)' : 'Player 1 cannot win'}, gain = {step.value}
    </div>}

    <style>{`
      .pw-scene{display:flex;flex-direction:column;gap:12px}
      .pw-scene h4{margin:0 0 6px;font-size:12px}
      .pw-row{display:flex;gap:6px;flex-wrap:wrap}
      .pw-num{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .pw-num small{font-size:10px;opacity:.7}
      .pw-num strong{font-size:16px}
      .pw-num--in{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .pw-num--end{background:#fbbf24;border-color:#b45309;color:#111827}
      .pw-table{display:grid;gap:2px;font-size:12px;overflow:auto}
      .pw-head{font-weight:600;text-align:center;opacity:.75}
      .pw-cell{min-height:24px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px}
      .pw-cell--off{border-color:transparent}
      .pw-cell--solved{background:#dcfce7;color:#14532d;font-weight:700}
      .pw-cell--current{outline:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .pw-stack{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .pw-call{padding:3px 8px;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-family:monospace;font-size:12px}
      .pw-empty{font-size:12px;opacity:.7}
      .pw-options{margin:0;font-size:13px}
      .pw-winner{padding:10px;border-radius:6px;font-weight:700;text-align:center}
      .pw-winner--yes{background:#dcfce7;color:#14532d}
      .pw-winner--no{background:#fee2e2;color:#7f1d1d}
    `}</style>
  </div>
}
