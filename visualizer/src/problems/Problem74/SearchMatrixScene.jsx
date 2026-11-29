// Unique scene for Problem 74: the grid read as one flat sorted list, with the lo, hi and mid window.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SearchMatrixScene({ run, step }) {
  const { matrix, target } = run.input
  const cols = matrix[0].length
  const inWindow = k => step.lo <= step.hi && k >= step.lo && k <= step.hi
  const midIndex = step.mid
  return <div className="s2m2-scene">
    <div className="s2m2-summary">
      <span>rows <b>{matrix.length}</b></span>
      <span>columns <b>{cols}</b></span>
      <span>target <b>{target}</b></span>
      <span>window <b>{step.lo}…{step.hi}</b></span>
    </div>
    <div className="s2m2-grid-wrap" role="region" aria-label="Matrix flattened by index" tabIndex={0}>
      <table className="s2m2-grid">
        <tbody>
          {matrix.map((row, r) => <tr key={r}>
            {row.map((value, c) => {
              const k = r * cols + c
              const classes = ['s2m2-cell']
              if (!inWindow(k)) classes.push('s2m2-cell--outside')
              if (k === midIndex) classes.push('s2m2-cell--mid')
              if (step.phase === 'found' && k === midIndex) classes.push('s2m2-cell--found')
              return <td key={c} className={classes.join(' ')}>
                <small>{k}</small>
                <b>{value}</b>
              </td>
            })}
          </tr>)}
        </tbody>
      </table>
    </div>
    <section aria-label="Index mapping" className="s2m2-map">
      {midIndex >= 0
        ? <p>mid {midIndex} → row {step.r} (⌊{midIndex} ÷ {cols}⌋), column {step.c} ({midIndex} mod {cols}) → value <b>{step.value}</b> compared with target <b>{target}</b>.</p>
        : <p>{step.phase === 'not_found' ? 'The window is empty, so no cell is left to check.' : 'Flat index k sits at row ⌊k ÷ columns⌋ and column k mod columns.'}</p>}
    </section>
    <style>{`
      .s2m2-scene{display:flex;flex-direction:column;gap:10px}
      .s2m2-summary{display:flex;gap:12px;flex-wrap:wrap;font-size:13px}
      .s2m2-grid-wrap{overflow:auto;max-width:100%}
      .s2m2-grid{border-collapse:separate;border-spacing:4px}
      .s2m2-cell{border:1px solid var(--border);border-radius:6px;padding:4px 8px;min-width:44px;text-align:center;font-variant-numeric:tabular-nums}
      .s2m2-cell small{display:block;font-size:10px;color:var(--text-muted)}
      .s2m2-cell b{font-size:14px}
      .s2m2-cell--outside{opacity:.35}
      .s2m2-cell--mid{background:#fde68a;border:2px solid #d97706;color:#0f172a;}
      .s2m2-cell--found{background:#bbf7d0;border-color:#16a34a;color:#0f172a;}
      .s2m2-map p{margin:0;font-size:13px}
    `}</style>
  </div>
}
