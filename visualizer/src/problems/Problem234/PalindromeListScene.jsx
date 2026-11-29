// Unique visual for Problem 234: slow/fast midpoint search, reversal of the second half, then a pairwise compare.
// Reads only the step/run it is given. Every state is also labelled in text, not just colour.
export default function PalindromeListScene({ step }) {
  const values = step.values
  const secondHalfActive = step.mid !== null && step.phase !== 'start' && step.phase !== 'middle'
  const fastText = step.fast === null ? 'null' : step.fast
  return (
    <div className="pal-ll-scene">
      <section aria-label="List nodes">
        <h4>List (index, value) and pointers</h4>
        <div className="pal-ll-row">
          {values.map((value, index) => {
            const classes = ['pal-ll-node']
            if (index === step.slow) classes.push('is-slow')
            if (index === step.fast) classes.push('is-fast')
            if (secondHalfActive && index >= step.mid) classes.push('is-second')
            if (index === step.leftIndex) classes.push(step.match === false ? 'is-mismatch' : 'is-left')
            const tags = [index === step.slow ? 'slow' : null, index === step.fast ? 'fast' : null].filter(Boolean).join(' / ')
            return (
              <div key={index} className="pal-ll-cell">
                <span className={classes.join(' ')}>{value}</span>
                <small>{index}</small>
                <em>{tags}</em>
              </div>
            )
          })}
          <span className="pal-ll-null">null</span>
        </div>
        <p className="pal-ll-pointers">slow = {step.slow}, fast = {fastText}{step.mid !== null ? `, middle start = index ${step.mid}` : ''}</p>
      </section>

      <section aria-label="Reversed second half">
        <h4>Reversed second half</h4>
        <div className="pal-ll-row">
          {step.reversed.length === 0
            ? <span className="pal-ll-empty">not built yet</span>
            : step.reversed.map((value, index) => (
              <span key={index} className={`pal-ll-node is-reversed${index === step.rightIndex ? ' is-right' : ''}`}>{value}</span>
            ))}
          {step.reversed.length > 0 && <span className="pal-ll-null">null</span>}
        </div>
      </section>

      <p className={`pal-ll-result${step.result === null ? '' : step.result ? ' is-ok' : ' is-fail'}`}>
        {step.result === null ? 'Checking…' : step.result ? 'Palindrome: every pair matched' : 'Not a palindrome: a pair differed'}
      </p>

      <style>{`
        .pal-ll-scene{display:flex;flex-direction:column;gap:12px}
        .pal-ll-scene h4{margin:0 0 6px;font-size:12px}
        .pal-ll-row{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-start;min-height:44px}
        .pal-ll-cell{display:flex;flex-direction:column;align-items:center;min-width:34px}
        .pal-ll-cell small{color:var(--text-muted);font-size:10px}
        .pal-ll-cell em{font-size:10px;font-style:normal;color:#0369a1;min-height:12px}
        .pal-ll-node{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;padding:0 6px;border:1px solid var(--border);border-radius:6px;font-weight:700;background:var(--surface)}
        .pal-ll-node.is-second{background:#f5f3ff;border-color:#a78bfa;color:#0f172a;}
        .pal-ll-node.is-slow{border:2px solid #0ea5e9}
        .pal-ll-node.is-fast{border:2px solid #f97316}
        .pal-ll-node.is-left{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
        .pal-ll-node.is-right{background:#fef9c3;border-color:#ca8a04;outline:2px solid #fbbf24;color:#0f172a;}
        .pal-ll-node.is-mismatch{background:#fee2e2;border-color:#dc2626;color:#0f172a;}
        .pal-ll-node.is-reversed{background:#f5f3ff;border-color:#a78bfa;color:#0f172a;}
        .pal-ll-null{align-self:center;font-size:11px;color:var(--text-muted)}
        .pal-ll-pointers{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
        .pal-ll-empty{font-size:12px;color:var(--text-muted)}
        .pal-ll-result{margin:0;padding:8px;border-radius:6px;font-weight:700;border:1px solid var(--border)}
        .pal-ll-result.is-ok{background:#f0fdf4;color:#15803d;border-color:#86efac}
        .pal-ll-result.is-fail{background:#fef2f2;color:#b91c1c;border-color:#fca5a5}
      `}</style>
    </div>
  )
}
