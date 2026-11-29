// Unique scene for Problem 474: the zeros-by-ones budget table with the cell being updated,
// the string being counted, and the list of strings already processed. Reads only the frame.
export default function BudgetTableScene({ run, step }) {
  const { strs, m, n } = run.input
  const dp = step?.dp ?? Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const isCurrent = (i, j) => step?.phase === 'cell' && step.i === i && step.j === j
  return <div className="bt-scene">
    <section aria-label="Strings">
      <h4>Strings (item {step?.item !== null && step?.item !== undefined ? step.item + 1 : '-'} of {strs.length})</h4>
      <div className="bt-strs">
        {strs.map((text, index) => {
          const done = step?.item !== null && step?.item !== undefined && index < step.item
          const current = step?.item === index
          return <span key={index} className={`bt-str${current ? ' bt-str--current' : ''}${done ? ' bt-str--done' : ''}`}>
            {text}<small> {[...text].filter(c => c === '0').length}0 {text.length - [...text].filter(c => c === '0').length}1</small>
          </span>
        })}
      </div>
    </section>
    <section aria-label="Budget table">
      <h4>dp[zeros used cap i][ones cap j]</h4>
      <div className="bt-grid" style={{ gridTemplateColumns: `auto repeat(${n + 1}, minmax(26px, 1fr))` }}>
        <span className="bt-corner">i\j</span>
        {Array.from({ length: n + 1 }, (_, j) => <span key={`h-${j}`} className="bt-head">{j}</span>)}
        {dp.map((row, i) => <FragmentRow key={`r-${i}`} i={i} row={row} isCurrent={isCurrent} changed={step?.changed} />)}
      </div>
      <p className="bt-note">{step?.phase === 'cell' ? `Cell (${step.i}, ${step.j}): ${step.before} vs ${step.candidate}, ${step.changed ? 'updated' : 'kept'}.` : 'Rows are zero budgets, columns are one budgets.'}</p>
    </section>
    <style>{`
      .bt-scene{display:flex;flex-direction:column;gap:12px}
      .bt-scene h4{margin:0 0 6px;font-size:12px}
      .bt-strs{display:flex;flex-wrap:wrap;gap:6px}
      .bt-str{padding:4px 8px;border:1px solid #94a3b8;border-radius:4px;font-family:monospace;font-size:12px}
      .bt-str small{color:var(--text-muted);font-size:10px}
      .bt-str--current{border:2px solid #eab308;background:#fef08a;color:#0f172a;}
      .bt-str--done{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .bt-grid{display:grid;gap:3px;align-items:center;font-size:12px;font-family:monospace}
      .bt-head,.bt-corner{text-align:center;color:var(--text-muted);font-size:11px}
      .bt-cell{text-align:center;padding:4px 2px;border:1px solid #cbd5e1;border-radius:3px;background:var(--surface)}
      .bt-cell--now{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a;}
      .bt-cell--changed{background:#dcfce7;color:#0f172a;}
      .bt-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}

function FragmentRow({ i, row, isCurrent, changed }) {
  return <>
    <span className="bt-head">{i}</span>
    {row.map((value, j) => {
      const now = isCurrent(i, j)
      const cls = `bt-cell${now ? ' bt-cell--now' : ''}${now && changed ? ' bt-cell--changed' : ''}`
      return <span key={j} className={cls}>{value}</span>
    })}
  </>
}
