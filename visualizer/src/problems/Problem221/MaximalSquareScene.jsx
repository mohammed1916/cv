// Unique scene for Problem 221: the binary grid beside the dp table, with the current cell,
// the three neighbours it reads, and the best square outlined. Reads only the frame it is given.
export default function MaximalSquareScene({ run, step }) {
  const grid = run.input
  if (grid.length === 0) return <p className="ms-note">Empty matrix: no square exists.</p>
  const { i, j, bestAt } = step
  const inBest = (r, c) => bestAt && r > bestAt.i - bestAt.side && r <= bestAt.i && c > bestAt.j - bestAt.side && c <= bestAt.j
  const neighbour = (r, c) => step.phase === 'extend' && ((r === i - 1 && c === j) || (r === i && c === j - 1) || (r === i - 1 && c === j - 1))
  return <div className="ms-scene">
    <div className="ms-grids">
      <section aria-label="Binary matrix">
        <h4>Matrix</h4>
        <table className="ms-table"><tbody>
          {grid.map((row, r) => <tr key={r}>{row.map((cell, c) => {
            const cls = ['ms-cell', cell === '1' ? 'ms-cell--one' : '',
              r === i && c === j ? 'ms-cell--current' : '',
              neighbour(r, c) ? 'ms-cell--neighbour' : '',
              inBest(r, c) ? 'ms-cell--best' : ''].filter(Boolean).join(' ')
            return <td key={c} className={cls}>{cell}</td>
          })}</tr>)}
        </tbody></table>
      </section>
      <section aria-label="dp table">
        <h4>dp (side of square ending here)</h4>
        {step.dp ? <table className="ms-table"><tbody>
          {step.dp.map((row, r) => <tr key={r}>{row.map((value, c) => <td key={c}
            className={['ms-cell', value > 0 ? 'ms-cell--dp' : '', r === i && c === j ? 'ms-cell--current' : ''].filter(Boolean).join(' ')}>{value}</td>)}</tr>)}
        </tbody></table> : <span className="ms-note">Not built yet.</span>}
      </section>
    </div>
    <p className="ms-result" role="status">
      Best side {step.best}, area {step.best * step.best}
      {step.phase === 'extend' ? ` · min(${step.top}, ${step.left}, ${step.diag}) + 1 = ${step.dp[i][j]}` : ''}
    </p>
    <style>{`
      .ms-scene{display:flex;flex-direction:column;gap:10px}
      .ms-scene h4{margin:0 0 6px;font-size:12px}
      .ms-grids{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start}
      .ms-table{border-collapse:separate;border-spacing:2px}
      .ms-cell{width:28px;height:28px;text-align:center;font-family:monospace;font-size:12px;border:1px solid var(--border);border-radius:3px;background:var(--surface)}
      .ms-cell--one{background:#dbeafe;color:#0f172a;}
      .ms-cell--dp{font-weight:700;color:#1e3a8a}
      .ms-cell--neighbour{background:#fde68a;color:#0f172a;}
      .ms-cell--current{outline:2px solid #f59e0b;outline-offset:1px}
      .ms-cell--best{box-shadow:inset 0 0 0 2px #16a34a}
      .ms-note{font-size:12px;color:var(--text-muted)}
      .ms-result{margin:0;font-weight:700;font-size:13px}
    `}</style>
  </div>
}
