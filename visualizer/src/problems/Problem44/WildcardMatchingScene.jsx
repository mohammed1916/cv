// Unique scene for Problem 44: the two strings with pointers, and the DP table
// with the active cell and the cells it reads from.
export default function WildcardMatchingScene({ run, step }) {
  const { s, p } = run.input
  const { i, j, dp } = step
  const sourceKeys = new Set(step.sources.map(([r, c]) => `${r},${c}`))
  const activeS = step.phase !== 'init' && step.phase !== 'base' && step.phase !== 'done' ? i - 1 : -1
  const activeP = step.phase !== 'init' && step.phase !== 'done' ? j - 1 : -1
  const result = dp[s.length][p.length]

  return <div className="wm-scene">
    <div className="wm-strings" aria-label="Strings being compared">
      <div className="wm-row">
        <span className="wm-label">s</span>
        {s.length === 0 ? <span className="wm-empty">empty</span> : [...s].map((ch, index) =>
          <span key={index} className={`wm-char${index === activeS ? ' wm-char--s' : ''}`}>{ch}</span>)}
      </div>
      <div className="wm-row">
        <span className="wm-label">p</span>
        {p.length === 0 ? <span className="wm-empty">empty</span> : [...p].map((ch, index) =>
          <span key={index} className={`wm-char${index === activeP ? ' wm-char--p' : ''}${ch === '*' ? ' wm-char--star' : ch === '?' ? ' wm-char--qmark' : ''}`}>{ch}</span>)}
      </div>
    </div>

    <section aria-label="DP table">
      <h4>dp[i][j]: the first i characters of s match the first j characters of p</h4>
      <div className="wm-table-wrap">
        <table className="wm-table">
          <thead>
            <tr>
              <th className="wm-corner" />
              <th className="wm-head">ε</th>
              {[...p].map((ch, index) => <th key={index} className={`wm-head${index === activeP ? ' wm-head--active' : ''}`}>{ch}</th>)}
            </tr>
          </thead>
          <tbody>
            {dp.map((row, r) => <tr key={r}>
              <th className={`wm-head${r - 1 === activeS ? ' wm-head--active' : ''}`}>{r === 0 ? 'ε' : s[r - 1]}</th>
              {row.map((value, c) => {
                const isActive = r === i && c === j
                const isSource = sourceKeys.has(`${r},${c}`)
                const cls = ['wm-cell', value ? 'wm-cell--true' : 'wm-cell--false',
                  isActive ? 'wm-cell--active' : '', isSource ? 'wm-cell--source' : ''].filter(Boolean).join(' ')
                return <td key={c} className={cls} title={`dp[${r}][${c}] = ${value}`}>
                  <span>{value ? 'T' : 'F'}</span>
                </td>
              })}
            </tr>)}
          </tbody>
        </table>
      </div>
      <p className="wm-legend">Highlighted outline: the cell being computed. Blue cells: the cells it reads.</p>
    </section>

    <div className="wm-trackers">
      <div><span>i (s)</span><b>{step.phase === 'init' ? '—' : i}</b></div>
      <div><span>j (p)</span><b>{step.phase === 'init' ? '—' : j}</b></div>
      <div><span>phase</span><b>{step.phase}</b></div>
      <div><span>result</span><b className={step.phase === 'done' ? (result ? 'wm-yes' : 'wm-no') : ''}>{step.phase === 'done' ? String(result) : '…'}</b></div>
    </div>

    <style>{`
      .wm-scene{display:flex;flex-direction:column;gap:12px}
      .wm-scene h4{margin:0 0 6px;font-size:12px;font-weight:600}
      .wm-strings{display:flex;flex-direction:column;gap:6px;font-family:ui-monospace,monospace}
      .wm-row{display:flex;gap:4px;align-items:center;flex-wrap:wrap}
      .wm-label{width:18px;font-weight:700;font-size:12px}
      .wm-empty{color:var(--text-muted);font-size:12px}
      .wm-char{padding:3px 6px;border:1px solid var(--border);border-radius:4px;font-size:13px}
      .wm-char--s{background:#dbeafe;border-color:#2563eb;font-weight:700;color:#0f172a;}
      .wm-char--p{background:#fef3c7;border-color:#d97706;font-weight:700;color:#0f172a;}
      .wm-char--star{color:#b91c1c}
      .wm-char--qmark{color:#7c3aed}
      .wm-table-wrap{overflow:auto;max-width:100%}
      .wm-table{border-collapse:separate;border-spacing:2px;font-size:12px;font-family:ui-monospace,monospace}
      .wm-head{min-width:24px;padding:2px 4px;color:var(--text-muted);font-weight:600;text-align:center}
      .wm-head--active{color:#111827;background:#fef3c7;border-radius:4px}
      .wm-corner{width:4px}
      .wm-cell{width:26px;height:26px;text-align:center;border-radius:4px;border:1px solid var(--border);background:#f3f4f6;color:#6b7280}
      .wm-cell--true{background:#dcfce7;color:#166534;font-weight:700;border-color:#86efac}
      .wm-cell--source{background:#dbeafe;border-color:#2563eb;color:#1e40af}
      .wm-cell--active{outline:3px solid #f59e0b;outline-offset:1px}
      .wm-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .wm-trackers{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;font-size:12px}
      .wm-trackers div{display:flex;flex-direction:column;gap:2px;padding:6px;border:1px solid var(--border);border-radius:6px}
      .wm-trackers span{color:var(--text-muted);font-size:11px}
      .wm-trackers b{font-family:ui-monospace,monospace}
      .wm-yes{color:#15803d}
      .wm-no{color:#b91c1c}
    `}</style>
  </div>
}
