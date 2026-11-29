// Unique scene for Problem 348: the board with the played cell highlighted, plus the signed
// row, column and diagonal counters. A count of +n or -n marks a complete line.
export default function TicTacToeScene({ run, step }) {
  const { n } = step
  const mark = value => (value === 1 ? 'X' : value === 2 ? 'O' : '')
  const counterClass = value => (Math.abs(value) === n ? ' tt-counter--full' : '')
  return <div className="tt-scene">
    <div className="tt-board" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }} role="grid" aria-label="Board">
      {step.board.flat().map((value, index) => {
        const r = Math.floor(index / n)
        const c = index % n
        const active = step.active && step.active[0] === r && step.active[1] === c
        const onDiag = r === c || r + c === n - 1
        return <div key={index} role="gridcell" aria-label={`row ${r} column ${c} ${mark(value) || 'empty'}`}
          className={`tt-cell tt-cell--p${value}${active ? ' tt-cell--active' : ''}${onDiag ? ' tt-cell--diag' : ''}`}>
          {mark(value)}
        </div>
      })}
    </div>
    <div className="tt-counters">
      <div><b>rows</b> {step.rows.map((v, i) => <span key={i} className={`tt-counter${counterClass(v)}`}>r{i}:{v}</span>)}</div>
      <div><b>cols</b> {step.cols.map((v, i) => <span key={i} className={`tt-counter${counterClass(v)}`}>c{i}:{v}</span>)}</div>
      <div><b>diag</b> <span className={`tt-counter${counterClass(step.diag)}`}>{step.diag}</span> <b>anti</b> <span className={`tt-counter${counterClass(step.anti)}`}>{step.anti}</span></div>
    </div>
    <div className="tt-results" aria-label="Move results">
      {step.results.map((winner, index) => <span key={index} className={`tt-result${winner ? ' tt-result--win' : ''}`}>#{index + 1}: {winner || 0}</span>)}
    </div>
    <style>{`
      .tt-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .tt-board{display:grid;gap:4px;max-width:360px;width:100%;margin:0 auto}
      .tt-cell{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;border:2px solid var(--border,#d1d5db);border-radius:6px;background:var(--surface,#f9fafb);color:var(--text,#111827)}
      .tt-cell--diag{box-shadow:inset 0 0 0 1px #c4b5fd}
      .tt-cell--p1{color:#1d4ed8}
      .tt-cell--p2{color:#be123c}
      .tt-cell--active{border-width:3px;border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .tt-counters{display:flex;flex-direction:column;gap:6px;font-size:12px}
      .tt-counter{display:inline-block;margin:0 4px;padding:2px 6px;border-radius:4px;background:#f3f4f6;color:#111827}
      .tt-counter--full{background:#fde68a;font-weight:800;color:#0f172a;}
      .tt-results{display:flex;gap:6px;flex-wrap:wrap;font-size:12px}
      .tt-result{padding:3px 8px;border-radius:4px;border:1px solid #d1d5db}
      .tt-result--win{border-color:#f59e0b;background:#fef3c7;font-weight:700;color:#0f172a;}
    `}</style>
  </div>
}
