// Unique visual for Problem 97: the (m+1) x (n+1) reachability grid, with s3 showing which character is being matched.
// It reads only the frame it is given, so seeking backward needs no history.
export default function InterleavingStringScene({ run, step }) {
  const { s1, s2, s3 } = run.input
  const hasGrid = step.dp.length > 0
  const { i, j, s3Index } = step
  return <div className="is-scene">
    <section aria-label="Strings">
      <h4>s3 (characters matched so far in green)</h4>
      <div className="is-s3">
        {[...s3].map((ch, index) => {
          const cls = step.phase === 'done' ? (step.result ? 'is-s3-ok' : '') : (s3Index !== null && index === s3Index ? 'is-s3-now' : (s3Index !== null && index < s3Index + 1 ? 'is-s3-used' : ''))
          return <span key={index} className={`is-s3-char ${cls}`}>{ch}</span>
        })}
        {s3.length === 0 && <span className="is-empty">empty</span>}
      </div>
      <p className="is-sub">s1 = "{s1 || 'empty'}" (rows), s2 = "{s2 || 'empty'}" (columns)</p>
    </section>
    {hasGrid ? <section aria-label="Reachability grid">
      <h4>dp grid</h4>
      <div className="is-grid-wrap">
        <table className="is-grid">
          <thead>
            <tr>
              <th scope="col">ε</th>
              {[...s2].map((ch, col) => <th key={col} scope="col">{ch}</th>)}
            </tr>
          </thead>
          <tbody>
            {step.dp.map((row, r) => <tr key={r}>
              <th scope="row">{r === 0 ? 'ε' : s1[r - 1]}</th>
              {row.map((value, c) => {
                const known = step.known[r][c]
                const current = r === i && c === j
                const cls = ['is-cell', current ? 'is-cell--current' : '', !known ? 'is-cell--unknown' : value ? 'is-cell--true' : 'is-cell--false'].join(' ')
                return <td key={c} className={cls} aria-label={`dp ${r},${c}: ${known ? (value ? 'true' : 'false') : 'not yet computed'}`}>
                  {known ? (value ? 'T' : 'F') : '·'}
                </td>
              })}
            </tr>)}
          </tbody>
        </table>
      </div>
    </section> : <p className="is-sub">The lengths differ, so the answer is false without a table.</p>}
    {step.fromTop !== null && step.fromTop !== undefined && <p className="is-sub">From above (take s1 char): {String(step.fromTop)}</p>}
    {step.fromLeft !== null && step.fromLeft !== undefined && <p className="is-sub">From left (take s2 char): {String(step.fromLeft)}</p>}
    {step.result !== null && step.result !== undefined && <div className={`is-result ${step.result ? 'is-result--yes' : 'is-result--no'}`}>{step.result ? 'Interleaving' : 'Not an interleaving'}</div>}
    <style>{`
      .is-scene{display:flex;flex-direction:column;gap:10px}
      .is-scene h4{margin:0 0 6px;font-size:12px}
      .is-s3{display:flex;flex-wrap:wrap;gap:4px;min-height:30px}
      .is-s3-char{padding:4px 7px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700}
      .is-s3-used{background:#dcfce7;border-color:#86efac;color:#0f172a;}
      .is-s3-now{background:#fbbf24;border-color:#d97706;color:#0f172a;}
      .is-s3-ok{background:#bbf7d0;color:#0f172a;}
      .is-empty,.is-sub{color:var(--text-muted);font-size:12px;margin:4px 0}
      .is-grid-wrap{overflow:auto}
      .is-grid{border-collapse:separate;border-spacing:3px;font-size:12px}
      .is-grid th{font-family:monospace;color:var(--text-muted);padding:2px 6px}
      .is-grid td{width:32px;height:28px;text-align:center;border-radius:4px;font-weight:700;border:1px dashed var(--border)}
      .is-cell--true{background:#dcfce7;color:#166534;border:1px solid #86efac}
      .is-cell--false{background:#fee2e2;color:#991b1b;border:1px solid #fca5a5}
      .is-cell--unknown{color:var(--text-muted)}
      .is-cell--current{outline:3px solid #2563eb;outline-offset:1px}
      .is-result{padding:8px 10px;border-radius:6px;font-weight:700;font-size:13px}
      .is-result--yes{background:#dcfce7;color:#166534}
      .is-result--no{background:#fee2e2;color:#991b1b}
    `}</style>
  </div>
}
