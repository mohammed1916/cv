// Unique scene for Problem 115: the DP table with s down the rows and t across the columns.
export default function SubsequenceTableScene({ run, step }) {
  const s = Array.from(run.input.s), t = Array.from(run.input.t)
  const { cell } = step
  return <div className="dst-scene">
    <p className="dst-formula">{cell
      ? `dp[${cell.i}][${cell.j}]: skip s[${cell.i - 1}]${cell.matches ? ` or use it on t[${cell.j - 1}]` : ''}`
      : 'Fill the table row by row. Rows are prefixes of s, columns are prefixes of t.'}</p>
    <div className="dst-wrap" role="table" aria-label="Distinct subsequence table">
      <div className="dst-row" role="row">
        <span className="dst-head" role="columnheader">s \ t</span>
        <span className="dst-head" role="columnheader">ε</span>
        {t.map((ch, j) => <span key={j} className={`dst-head${cell && cell.j === j + 1 ? ' dst-head--active' : ''}`} role="columnheader">{ch}</span>)}
      </div>
      {step.table.map((row, i) => <div className="dst-row" role="row" key={i}>
        <span className={`dst-head${cell && cell.i === i ? ' dst-head--active' : ''}`} role="rowheader">{i === 0 ? 'ε' : s[i - 1]}</span>
        {row.map((value, j) => {
          const current = cell && cell.i === i && cell.j === j
          const used = cell && cell.matches && cell.i - 1 === i && cell.j - 1 === j
          return <span key={j} role="cell" className={`dst-cell${current ? ' dst-cell--current' : ''}${used ? ' dst-cell--source' : ''}${value > 0 ? ' dst-cell--filled' : ''}`}>{value}</span>
        })}
      </div>)}
    </div>
    <style>{`
      .dst-scene{display:flex;flex-direction:column;gap:10px}
      .dst-formula{margin:0;font-size:13px}
      .dst-wrap{overflow:auto;display:flex;flex-direction:column;gap:3px}
      .dst-row{display:flex;gap:3px}
      .dst-head,.dst-cell{min-width:34px;padding:4px 6px;text-align:center;font-size:12px;border-radius:4px;border:1px solid var(--border)}
      .dst-head{font-weight:700;background:var(--surface)}
      .dst-head--active{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .dst-cell{background:transparent;color:var(--text-muted)}
      .dst-cell--filled{color:var(--text);font-weight:600}
      .dst-cell--source{outline:2px solid #0ea5e9}
      .dst-cell--current{background:#fde68a;border-color:#d97706;color:#78350f;font-weight:700}
    `}</style>
  </div>
}
