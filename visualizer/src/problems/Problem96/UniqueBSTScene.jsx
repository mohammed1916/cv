// Unique visual for Problem 96: the Catalan counting table, the current root's two operands and the running sum.
// It reads only the frame it is given, so seeking backward needs no history.
export default function UniqueBSTScene({ step }) {
  const { dp, filled, i, left, right } = step
  const role = idx => {
    if (idx === i) return 'building'
    if (idx === left) return 'left operand'
    if (idx === right) return 'right operand'
    return filled[idx] ? 'final' : 'pending'
  }
  return <div className="ub-scene">
    <p className="ub-note">dp[k] counts the BST shapes over k keys. Each root splits the keys, and the two sides multiply.</p>
    <div className="ub-expr" aria-live="polite">{step.expr}</div>
    <section aria-label="DP table">
      <h4>DP table</h4>
      <div className="ub-table">
        {dp.map((value, idx) => <div key={idx} className={`ub-cell ub-cell--${role(idx).replace(' ', '-')}`}>
          <span className="ub-value">{filled[idx] || idx === i ? value : '·'}</span>
          <span className="ub-index">dp[{idx}]</span>
          <span className="ub-tag">{role(idx)}</span>
        </div>)}
      </div>
    </section>
    <ul className="ub-legend">
      <li><span className="ub-swatch ub-cell--building" />building dp[i]</li>
      <li><span className="ub-swatch ub-cell--left-operand" />left dp[j-1]</li>
      <li><span className="ub-swatch ub-cell--right-operand" />right dp[i-j]</li>
      <li><span className="ub-swatch ub-cell--final" />final</li>
      <li><span className="ub-swatch ub-cell--pending" />pending</li>
    </ul>
    <p className="ub-message">{step.message}</p>
    <style>{`
      .ub-scene{display:flex;flex-direction:column;gap:12px}
      .ub-note{margin:0;font-size:12px;color:var(--text-muted)}
      .ub-scene h4{margin:0 0 6px;font-size:12px}
      .ub-expr{padding:10px;border:2px solid #7c3aed;border-radius:8px;text-align:center;font-family:monospace;font-weight:700;color:#5b21b6}
      .ub-table{display:flex;flex-wrap:wrap;gap:8px}
      .ub-cell{min-width:52px;padding:8px 6px;border-radius:6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px;border:1px dashed var(--border);color:var(--text-muted);background:var(--surface)}
      .ub-cell--final{background:#f5f3ff;border:1px solid #c4b5fd;color:#5b21b6}
      .ub-cell--building{background:#ede9fe;border:3px solid #7c3aed;color:#5b21b6}
      .ub-cell--left-operand{background:#dbeafe;border:3px solid #2563eb;color:#1e40af}
      .ub-cell--right-operand{background:#dcfce7;border:3px solid #16a34a;color:#166534}
      .ub-value{font-weight:800;font-size:16px}
      .ub-index{font-family:monospace;font-size:11px}
      .ub-tag{font-size:10px}
      .ub-legend{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:0;padding:0;font-size:11px;color:var(--text-muted)}
      .ub-swatch{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:middle;border:1px solid var(--border)}
      .ub-message{margin:0;padding:10px;border-radius:8px;background:#f5f3ff;color:#5b21b6;font-size:12px}
    `}</style>
  </div>
}
