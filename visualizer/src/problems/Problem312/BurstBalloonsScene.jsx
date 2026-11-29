// Unique scene for Problem 312: the padded balloon row with the interval (l, r) and candidate k marked,
// plus the dp triangle with the cell being filled. It reads only the frame, so seeking backward needs no history.
export default function BurstBalloonsScene({ run, step }) {
  const { balloons, dp, left, right, k } = step
  const n = balloons.length
  const cells = Array.from({ length: n }, (_, index) => index)
  const roleOf = index => {
    if (index === left && index === right) return ''
    if (index === left) return 'L'
    if (index === right) return 'R'
    if (index === k) return 'k'
    return ''
  }
  return <div className="bb-scene">
    <section aria-label="Padded balloons">
      <h4>Padded row (1 at each end is virtual)</h4>
      <div className="bb-row">
        {cells.map(index => <div key={index} className={`bb-balloon${index === 0 || index === n - 1 ? ' bb-balloon--pad' : ''}${index > left && index < right && left !== null ? ' bb-balloon--inside' : ''}${index === k ? ' bb-balloon--k' : ''}`}>
          <b>{balloons[index]}</b><small>{roleOf(index) || index}</small>
        </div>)}
      </div>
      <p className="bb-key">L and R are the surviving neighbours of the interval; k is the balloon burst last inside it.</p>
    </section>
    <section aria-label="dp table">
      <h4>dp[l][r] (best coins strictly between l and r)</h4>
      <div className="bb-table-wrap">
        <table className="bb-table"><thead><tr><th />{cells.map(c => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{cells.map(row => <tr key={row}><th>{row}</th>{cells.map(col => {
            if (col <= row) return <td key={col} className="bb-cell bb-cell--blank" />
            const active = row === left && col === right
            return <td key={col} className={`bb-cell${active ? ' bb-cell--active' : ''}`}>{dp[row][col]}</td>
          })}</tr>)}</tbody>
        </table>
      </div>
    </section>
    <style>{`
      .bb-scene{display:flex;flex-direction:column;gap:10px}
      .bb-scene h4{margin:0 0 6px;font-size:12px}
      .bb-row{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
      .bb-balloon{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .bb-balloon b{font-size:15px}
      .bb-balloon small{font-size:10px;color:var(--text-muted)}
      .bb-balloon--pad{background:#f3f4f6;border-style:dashed;color:#0f172a;}
      .bb-balloon--inside{background:#e0f2fe;color:#0f172a;}
      .bb-balloon--k{background:#fde68a;border-color:#d97706;font-weight:700;color:#0f172a;}
      .bb-key{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .bb-table-wrap{overflow:auto}
      .bb-table{border-collapse:separate;border-spacing:2px;font-size:12px;margin:0 auto}
      .bb-table th{font-weight:500;color:var(--text-muted);padding:2px 4px}
      .bb-cell{min-width:28px;text-align:center;padding:3px 4px;border:1px solid var(--border);border-radius:3px;font-variant-numeric:tabular-nums}
      .bb-cell--blank{border-color:transparent}
      .bb-cell--active{background:#fde68a;font-weight:700;outline:2px solid #d97706;color:#0f172a;}
    `}</style>
  </div>
}
