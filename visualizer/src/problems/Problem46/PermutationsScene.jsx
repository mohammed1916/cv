// Unique scene for Problem 46: the current path, a used flag for each input position,
// and the list of permutations recorded so far.
export default function PermutationsScene({ run, step }) {
  const nums = run.input
  const recorded = run.result.slice(0, step.found)
  const latest = step.phase === 'record' ? recorded.length - 1 : -1
  return <div className="perm-scene">
    <section aria-label="Current path">
      <h4>Current path</h4>
      <div className="perm-row">
        <span className="perm-bracket">[</span>
        {step.path.length === 0 ? <span className="perm-empty">empty</span>
          : step.path.map((value, index) => <span key={`${index}-${value}`} className="perm-cell perm-cell--path">{value}</span>)}
        <span className="perm-bracket">]</span>
      </div>
    </section>
    <section aria-label="Used positions">
      <h4>Positions (✓ = used in the path)</h4>
      <div className="perm-row">
        {nums.map((value, index) => {
          const isActive = step.index === index
          const cls = ['perm-cell', step.used[index] ? 'perm-cell--used' : '', isActive ? 'perm-cell--active' : ''].filter(Boolean).join(' ')
          return <div key={index} className={cls} title={`nums[${index}]`}>
            <span className="perm-value">{value}</span>
            <span className="perm-flag">{step.used[index] ? '✓' : '○'}</span>
            <span className="perm-index">[{index}]</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Recorded permutations">
      <h4>Results ({recorded.length} of {run.result.length})</h4>
      <div className="perm-results">
        {recorded.length === 0 ? <span className="perm-empty">none recorded yet</span>
          : recorded.map((perm, index) => <span key={index} className={`perm-result${index === latest ? ' perm-result--new' : ''}`}>[{perm.join(', ')}]</span>)}
      </div>
    </section>
    <style>{`
      .perm-scene{display:flex;flex-direction:column;gap:12px}
      .perm-scene h4{margin:0 0 6px;font-size:12px;font-weight:600}
      .perm-row{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-start;min-height:34px}
      .perm-bracket{font-size:18px;line-height:34px;color:var(--text-muted)}
      .perm-empty{color:var(--text-muted);font-size:12px;line-height:34px}
      .perm-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-size:13px}
      .perm-cell--path{justify-content:center;min-height:34px;background:#dbeafe;border-color:#0ea5e9;color:#1e40af;font-weight:700}
      .perm-cell--used{background:#f0fdf4;border-color:#86efac;color:#0f172a;}
      .perm-cell--active{outline:3px solid #f59e0b;outline-offset:1px}
      .perm-value{font-weight:700}
      .perm-flag{font-size:11px;color:#15803d}
      .perm-index{font-size:10px;color:var(--text-muted)}
      .perm-results{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .perm-result{padding:5px 9px;border:1px solid #86efac;border-radius:5px;background:#f0fdf4;color:#15803d;font-family:ui-monospace,monospace;font-size:12px}
      .perm-result--new{border:2px solid #22c55e;background:#bbf7d0;color:#0f172a;}
    `}</style>
  </div>
}
