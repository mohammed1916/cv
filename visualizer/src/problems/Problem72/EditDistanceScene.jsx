// Unique scene for Problem 72: the DP table with word1 down the rows and word2 across the columns.
// It reads only the frame it is given, so seeking backward needs no history.
export default function EditDistanceScene({ run, step }) {
  const { word1, word2 } = run.input
  const cols = [...word2]
  const rows = [...word1]
  const cell = (i, j) => step.table[i][j]
  const isCurrent = (i, j) => i === step.i && j === step.j
  const isNeighbor = (i, j) => {
    if (!step.neighbors || step.i < 1) return false
    const { i: ci, j: cj } = step
    if (step.phase === 'match') return i === ci - 1 && j === cj - 1
    return (i === ci - 1 && j === cj) || (i === ci && j === cj - 1) || (i === ci - 1 && j === cj - 1)
  }
  return <div className="ed-scene">
    <div className="ed-table-wrap" role="region" aria-label="Edit distance table" tabIndex={0}>
      <table className="ed-table">
        <thead>
          <tr>
            <th>word1 \ word2</th>
            <th>ε</th>
            {cols.map((letter, j) => <th key={j}>{letter}</th>)}
          </tr>
        </thead>
        <tbody>
          {step.table.map((row, i) => <tr key={i}>
            <th>{i === 0 ? 'ε' : rows[i - 1]}</th>
            {row.map((value, j) => {
              const classes = ['ed-td']
              if (value === null) classes.push('ed-td--empty')
              if (isCurrent(i, j)) classes.push(step.phase === 'match' ? 'ed-td--match' : 'ed-td--current')
              else if (isNeighbor(i, j)) classes.push('ed-td--neighbor')
              return <td key={j} className={classes.join(' ')}>
                {value ?? ''}
              </td>
            })}
          </tr>)}
        </tbody>
      </table>
    </div>
    <section aria-label="Current comparison" className="ed-compare">
      <p>
        {step.i > 0 && step.j > 0 && step.phase !== 'done'
          ? <>Comparing <b>{rows[step.i - 1]}</b> (word1 position {step.i - 1}) with <b>{cols[step.j - 1]}</b> (word2 position {step.j - 1}).</>
          : step.phase === 'done' ? <>Answer is the bottom-right cell: <b>{cell(run.input.word1.length, run.input.word2.length)}</b>.</>
          : 'Filling the table one cell at a time.'}
      </p>
      {step.neighbors && step.phase === 'mismatch' && <p className="ed-legend">
        Delete reads the cell above, insert reads the cell to the left, replace reads the diagonal. Each costs 1 more.
      </p>}
      {step.neighbors && step.phase === 'match' && <p className="ed-legend">Equal letters: take the diagonal with no extra cost.</p>}
    </section>
    <style>{`
      .ed-scene{display:flex;flex-direction:column;gap:10px}
      .ed-table-wrap{overflow:auto;max-width:100%}
      .ed-table{border-collapse:collapse;font-size:13px}
      .ed-table th,.ed-td{border:1px solid var(--border);padding:4px 7px;min-width:28px;text-align:center}
      .ed-table th{background:var(--surface);font-weight:700}
      .ed-td{font-variant-numeric:tabular-nums}
      .ed-td--empty{color:var(--text-muted)}
      .ed-td--neighbor{background:#e0f2fe;color:#0f172a;}
      .ed-td--current{background:#fde68a;font-weight:700;outline:2px solid #d97706;color:#0f172a;}
      .ed-td--match{background:#bbf7d0;font-weight:700;outline:2px solid #16a34a;color:#0f172a;}
      .ed-compare p{margin:0 0 4px;font-size:13px}
      .ed-legend{color:var(--text-muted)}
    `}</style>
  </div>
}
