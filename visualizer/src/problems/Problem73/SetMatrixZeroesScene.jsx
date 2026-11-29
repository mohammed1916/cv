// Unique scene for Problem 73: the grid with marked rows and columns, the active cell, and the sets.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SetMatrixZeroesScene({ run, step }) {
  const rowMarks = new Set(step.rows)
  const colMarks = new Set(step.cols)
  const width = step.matrix[0].length
  return <div className="smz2-scene">
    <div className="smz2-sets">
      <span>rows to clear: <b>{'{' + step.rows.join(', ') + '}'}</b></span>
      <span>columns to clear: <b>{'{' + step.cols.join(', ') + '}'}</b></span>
    </div>
    <div className="smz2-grid-wrap" role="region" aria-label="Matrix" tabIndex={0}>
      <table className="smz2-grid">
        <thead>
          <tr>
            <th aria-label="row index corner" />
            {Array.from({ length: width }, (_, c) => <th key={c} className={colMarks.has(c) ? 'smz2-col-marked' : ''}>c{c}{colMarks.has(c) ? ' ✕' : ''}</th>)}
          </tr>
        </thead>
        <tbody>
          {step.matrix.map((row, r) => <tr key={r}>
            <th className={rowMarks.has(r) ? 'smz2-row-marked' : ''}>r{r}{rowMarks.has(r) ? ' ✕' : ''}</th>
            {row.map((value, c) => {
              const active = r === step.r && c === step.c
              const classes = ['smz2-cell']
              if (rowMarks.has(r) || colMarks.has(c)) classes.push('smz2-cell--marked')
              if (value === 0) classes.push('smz2-cell--zero')
              if (active) classes.push('smz2-cell--active')
              return <td key={c} className={classes.join(' ')}>{value}</td>
            })}
          </tr>)}
        </tbody>
      </table>
    </div>
    <p className="smz2-note">
      {step.phase === 'scan' || step.phase === 'mark' ? 'Pass 1 reads the original grid and only records marks.'
        : step.phase === 'zero' ? 'Pass 2 clears marked cells. Marks never change during this pass.'
        : step.phase === 'done' ? 'Grid changed in place.' : 'Start of pass 1.'}
    </p>
    <style>{`
      .smz2-scene{display:flex;flex-direction:column;gap:10px}
      .smz2-sets{display:flex;gap:14px;flex-wrap:wrap;font-size:13px}
      .smz2-grid-wrap{overflow:auto;max-width:100%}
      .smz2-grid{border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
      .smz2-grid th,.smz2-grid td{border:1px solid var(--border);padding:4px 7px;min-width:30px;text-align:center}
      .smz2-grid th{background:var(--surface);font-size:12px;font-weight:600}
      .smz2-row-marked,.smz2-col-marked{background:#fee2e2!important;color:#991b1b}
      .smz2-cell--marked{background:#fef2f2;color:#0f172a;}
      .smz2-cell--zero{font-weight:700;color:#b91c1c}
      .smz2-cell--active{outline:2px solid #2563eb;background:#dbeafe!important;color:#0f172a;}
      .smz2-note{margin:0;font-size:13px;color:var(--text-muted)}
    `}</style>
  </div>
}
