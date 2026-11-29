// Unique scene for Problem 464: the number chips (used or free), the running total against the
// target, the candidate being tried, the call depth and the memo of solved used-number sets.
// Every value comes from the frame, so seeking backward needs no history.
const MEMO_PREVIEW = 40

export default function Problem464Scene({ run, step }) {
  const { maxChoosable, desiredTotal } = run.input
  const numbers = Array.from({ length: maxChoosable }, (_, index) => index + 1)
  const used = new Set(step.used ?? [])
  const memo = step.memo ?? []
  const shown = memo.slice(0, MEMO_PREVIEW)
  const label = mask => {
    const list = numbers.filter(n => mask & (1 << (n - 1)))
    return list.length ? `{${list.join(', ')}}` : '{ }'
  }
  const reachedPercent = Math.min(100, Math.round((step.total / Math.max(desiredTotal, 1)) * 100))

  return <div className="p464-scene">
    <section aria-label="Numbers">
      <h4>Numbers 1 to {maxChoosable} (struck through once used)</h4>
      <div className="p464-chips">
        {numbers.map(n => {
          const isUsed = used.has(n)
          const isCandidate = step.candidate === n
          return <span key={n} className={`p464-chip${isUsed ? ' p464-chip--used' : ''}${isCandidate ? ' p464-chip--candidate' : ''}`}>{n}</span>
        })}
      </div>
    </section>

    <section aria-label="Running total">
      <h4>Running total against the target</h4>
      <div className="p464-bar" role="img" aria-label={`total ${step.total} of target ${desiredTotal}`}>
        <div className="p464-bar-fill" style={{ width: `${reachedPercent}%` }} />
      </div>
      <p className="p464-note">total {step.total} of target {desiredTotal}{step.candidate ? `, trying ${step.candidate}` : ''}</p>
    </section>

    <div className="p464-tiles">
      <div className="p464-tile">
        <span>Call depth</span>
        <strong>{step.depth ?? 0}</strong>
      </div>
      <div className={`p464-tile p464-tile--${step.outcome === true ? 'win' : step.outcome === false ? 'loss' : 'open'}`}>
        <span>Position outcome</span>
        <strong>{step.outcome === true ? 'WIN' : step.outcome === false ? 'LOSS' : '?'}</strong>
      </div>
    </div>

    <section aria-label="Memo of solved sets">
      <h4>Memo: used sets already solved ({memo.length})</h4>
      {shown.length === 0 ? <p className="p464-note">Nothing stored yet.</p> : <ul className="p464-memo">
        {shown.map(entry => <li key={entry.mask} className={entry.win ? 'p464-memo--win' : 'p464-memo--loss'}>
          <span className="p464-mono">{label(entry.mask)}</span> {entry.win ? 'win' : 'loss'}
        </li>)}
      </ul>}
      {memo.length > MEMO_PREVIEW && <p className="p464-note">+{memo.length - MEMO_PREVIEW} more stored</p>}
    </section>

    <style>{`
      .p464-scene{display:flex;flex-direction:column;gap:12px}
      .p464-scene h4{margin:0 0 6px;font-size:12px}
      .p464-chips{display:flex;flex-wrap:wrap;gap:6px}
      .p464-chip{min-width:30px;text-align:center;padding:4px 6px;border:1px solid #3b82f6;border-radius:4px;background:#dbeafe;color:#1e40af;font-weight:700}
      .p464-chip--used{background:var(--surface2,#f3f4f6);border-color:var(--border);color:var(--text-muted);text-decoration:line-through}
      .p464-chip--candidate{outline:3px solid #eab308;outline-offset:1px}
      .p464-bar{height:14px;border-radius:7px;background:var(--surface2,#f3f4f6);border:1px solid var(--border);overflow:hidden}
      .p464-bar-fill{height:100%;background:#10b981}
      .p464-note{margin:4px 0 0;font-size:12px;color:var(--text-muted)}
      .p464-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .p464-tile{padding:10px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:4px;font-size:12px}
      .p464-tile strong{font-size:20px;font-family:monospace}
      .p464-tile--win{background:#d1fae5;border-color:#10b981;color:#0f172a;}
      .p464-tile--loss{background:#fecdd3;border-color:#f87171;color:#0f172a;}
      .p464-memo{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:3px;max-height:180px;overflow:auto;font-size:12px}
      .p464-memo li{padding:3px 6px;border-radius:4px;border:1px solid var(--border)}
      .p464-memo--win{background:#f0fdf4;border-color:#86efac;color:#0f172a;}
      .p464-memo--loss{background:#fef2f2;border-color:#fca5a5;color:#0f172a;}
      .p464-mono{font-family:monospace}
    `}</style>
  </div>
}
