import { binomial } from './algorithm'

// Unique scene for Problem 77: a number line 1..n showing the chosen path, the candidate
// range after pruning, and the groups recorded so far. Reads only the frame it is given.
export default function CombinationsScene({ run, step }) {
  const { n, k } = run.input
  const numbers = Array.from({ length: n }, (_, index) => index + 1)
  const hasRange = step.last !== null && step.start !== null
  const total = binomial(n, k)

  const cellClass = value => {
    const classes = ['cmb77-cell']
    if (step.path.includes(value)) classes.push('cmb77-cell--path')
    if (step.current === value) classes.push('cmb77-cell--current')
    if (hasRange && value >= step.start && value <= step.last) classes.push('cmb77-cell--candidate')
    else if (hasRange && value < step.start) classes.push('cmb77-cell--skipped')
    else if (hasRange && value > step.last) classes.push('cmb77-cell--pruned')
    return classes.join(' ')
  }

  return <div className="cmb77-scene">
    <section aria-label="Number line">
      <h4>Values 1 to {n}, choose {k}</h4>
      <div className="cmb77-line">
        {numbers.map(value => <div key={value} className="cmb77-column">
          <div className={cellClass(value)}>{value}</div>
        </div>)}
      </div>
      <p className="cmb77-legend">
        {hasRange ? `Candidates ${step.start} to ${step.last}. ` : ''}
        Filled = in the path. Outlined = being tried. Dashed = pruned (too few values would remain). Grey = before the start.
      </p>
    </section>

    <section aria-label="Current path">
      <h4>Current path ({step.path.length} of {k})</h4>
      <div className="cmb77-path">
        {step.path.length === 0 ? <span className="cmb77-empty">empty</span>
          : step.path.map((value, index) => <span key={`${index}-${value}`} className="cmb77-chip">{value}</span>)}
      </div>
    </section>

    <section aria-label="Recorded groups">
      <h4>Recorded groups ({step.res.length} of {total})</h4>
      <div className="cmb77-results">
        {step.res.length === 0 ? <span className="cmb77-empty">none recorded yet</span>
          : step.res.map((group, index) => <span key={group.join(',')} className={index === step.res.length - 1 && step.phase === 'record' ? 'cmb77-group cmb77-group--new' : 'cmb77-group'}>[{group.join(', ')}]</span>)}
      </div>
    </section>

    <style>{`
      .cmb77-scene{display:flex;flex-direction:column;gap:12px}
      .cmb77-scene h4{margin:0 0 6px;font-size:12px}
      .cmb77-line{display:flex;gap:6px;flex-wrap:wrap}
      .cmb77-cell{width:38px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:6px;border:1px solid var(--border);font-weight:700;color:#111827;background:#f9fafb}
      .cmb77-cell--candidate{background:#e0e7ff;color:#0f172a;}
      .cmb77-cell--path{background:#2563eb;color:#fff;border-color:#1d4ed8}
      .cmb77-cell--current{outline:3px solid #f59e0b}
      .cmb77-cell--skipped{background:#e5e7eb;color:#6b7280}
      .cmb77-cell--pruned{border-style:dashed;color:#6b7280;background:transparent}
      .cmb77-legend{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .cmb77-path,.cmb77-results{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .cmb77-chip{padding:6px 10px;border:1px solid #1d4ed8;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-weight:700}
      .cmb77-group{padding:6px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:13px}
      .cmb77-group--new{border:2px solid #22c55e;background:#bbf7d0;color:#0f172a;}
      .cmb77-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
