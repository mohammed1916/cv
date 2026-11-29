// Unique scene for Problem 47: the sorted values with copy groups, the used flags, the
// path, and the skip rule that prunes an equal copy whose earlier copy is unused.
export default function PermutationsIIScene({ run, step }) {
  const sorted = run.sorted
  const recorded = run.result.slice(0, step.found)
  const latest = step.phase === 'record' ? recorded.length - 1 : -1
  const copyAbove = index => index > 0 && sorted[index] === sorted[index - 1]
  return <div className="pii-scene">
    <section aria-label="Sorted values">
      <h4>Sorted values (equal copies are adjacent; each copy has its own position)</h4>
      <div className="pii-row">
        {sorted.map((value, index) => {
          const isActive = step.index === index
          const cls = ['pii-cell', step.used[index] ? 'pii-cell--used' : '', isActive ? 'pii-cell--active' : '',
            isActive && step.phase === 'skip-copy' ? 'pii-cell--pruned' : '', copyAbove(index) ? 'pii-cell--copy' : ''].filter(Boolean).join(' ')
          return <div key={index} className={cls} title={`nums[${index}] = ${value}`}>
            <span className="pii-value">{value}</span>
            <span className="pii-flag">{step.used[index] ? 'used' : 'free'}</span>
            <span className="pii-index">[{index}]</span>
          </div>
        })}
      </div>
      {step.phase === 'skip-copy' && <p className="pii-note">Pruned: the equal copy before this position is unused, so this branch would repeat it.</p>}
      {step.phase === 'skip-used' && <p className="pii-note">Skipped: this position is already in the path.</p>}
    </section>
    <section aria-label="Current path">
      <h4>Current path</h4>
      <div className="pii-row">
        <span className="pii-bracket">[</span>
        {step.path.length === 0 ? <span className="pii-empty">empty</span>
          : step.path.map((value, index) => <span key={`${index}-${value}`} className="pii-path">{value}</span>)}
        <span className="pii-bracket">]</span>
      </div>
    </section>
    <section aria-label="Recorded permutations">
      <h4>Results ({recorded.length} of {run.result.length})</h4>
      <div className="pii-results">
        {recorded.length === 0 ? <span className="pii-empty">none recorded yet</span>
          : recorded.map((perm, index) => <span key={index} className={`pii-result${index === latest ? ' pii-result--new' : ''}`}>[{perm.join(', ')}]</span>)}
      </div>
    </section>
    <style>{`
      .pii-scene{display:flex;flex-direction:column;gap:12px}
      .pii-scene h4{margin:0 0 6px;font-size:12px;font-weight:600}
      .pii-row{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-start;min-height:34px}
      .pii-bracket{font-size:18px;line-height:34px;color:var(--text-muted)}
      .pii-empty{color:var(--text-muted);font-size:12px;line-height:34px}
      .pii-cell{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-size:13px}
      .pii-cell--copy{border-style:dashed}
      .pii-cell--used{background:#f0fdf4;border-color:#86efac;color:#0f172a;}
      .pii-cell--active{outline:3px solid #f59e0b;outline-offset:1px}
      .pii-cell--pruned{background:#fee2e2;border-color:#f87171;color:#0f172a;}
      .pii-value{font-weight:700}
      .pii-flag{font-size:10px;color:var(--text-muted)}
      .pii-index{font-size:10px;color:var(--text-muted)}
      .pii-path{padding:6px 10px;border:1px solid #0ea5e9;border-radius:4px;background:#dbeafe;color:#1e40af;font-weight:700}
      .pii-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .pii-results{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .pii-result{padding:5px 9px;border:1px solid #86efac;border-radius:5px;background:#f0fdf4;color:#15803d;font-family:ui-monospace,monospace;font-size:12px}
      .pii-result--new{border:2px solid #22c55e;background:#bbf7d0;color:#0f172a;}
    `}</style>
  </div>
}
