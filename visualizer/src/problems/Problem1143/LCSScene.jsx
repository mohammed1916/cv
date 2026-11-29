// Unique scene for Problem 1143: the 2-D DP table with the active cell, its two letters and the match decision.
// It reads only the frame it is given (the table is copied into every snapshot).
export default function LCSScene({ run, step }) {
  const [first, second] = run.input
  const snap = step.snapshot
  const table = snap.table
  const cell = snap.cell
  const [ci, cj] = cell ?? [-1, -1]
  const same = snap.same === null || snap.same === undefined ? null : snap.same
  return <div className="lcs-scene">
    <div className="lcs-table-wrap">
      <table className="lcs-table" aria-label={`LCS table for ${first} and ${second}`}>
        <thead>
          <tr>
            <th scope="col">ε</th>
            {[...second].map((letter, j) => <th scope="col" key={j} className={cj === j + 1 ? 'lcs-active-col' : ''}>{letter}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.map((row, i) => <tr key={i}>
            <th scope="row" className={ci === i ? 'lcs-active-row' : ''}>{i === 0 ? 'ε' : first[i - 1]}</th>
            {row.map((value, j) => {
              const active = ci === i && cj === j
              const kind = active ? (same === true ? 'lcs-match' : same === false ? 'lcs-miss' : 'lcs-active') : ''
              return <td key={j} className={`lcs-cell ${kind}`}>{value === null ? '·' : value}</td>
            })}
          </tr>)}
        </tbody>
      </table>
    </div>
    <dl className="lcs-info">
      <div><dt>Cell</dt><dd>{cell ? `dp[${ci}][${cj}]` : 'none'}</dd></div>
      <div><dt>Letters</dt><dd>{cell && ci > 0 && cj > 0 ? `'${first[ci - 1]}' vs '${second[cj - 1]}'` : '—'}</dd></div>
      <div><dt>Decision</dt><dd>{same === null ? '—' : same ? 'match: diagonal + 1' : 'no match: larger neighbour'}</dd></div>
    </dl>
    <style>{`
      .lcs-scene{display:flex;flex-direction:column;gap:10px}
      .lcs-table-wrap{overflow:auto}
      .lcs-table{border-collapse:separate;border-spacing:3px;font-size:13px}
      .lcs-table th{padding:4px 6px;color:var(--text-muted);font-weight:600}
      .lcs-table .lcs-cell{min-width:34px;height:34px;text-align:center;border:1px solid var(--border);border-radius:4px;font-weight:700}
      .lcs-active-row,.lcs-active-col{color:#0f766e}
      .lcs-active{background:#fef3c7;color:#0f172a;}
      .lcs-match{background:#bbf7d0;color:#0f172a;}
      .lcs-miss{background:#fecaca;color:#0f172a;}
      .lcs-info{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0;font-size:12px}
      .lcs-info div{padding:6px;border:1px solid var(--border);border-radius:6px}
      .lcs-info dt{color:var(--text-muted)}
      .lcs-info dd{margin:0;font-weight:700}
    `}</style>
  </div>
}
