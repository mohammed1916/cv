// Unique scene for Problem 294: the state being searched, the recursion path of states, and the
// most recent memo entries. Reads only the frame it is given, so seeking backward needs no history.
export default function FlipGameIIScene({ run, step }) {
  const cells = [...(step.state ?? run.input)]
  const move = step.move
  const next = step.next
  const path = step.path ?? []
  return <div className="fg2-scene">
    <section aria-label="State being searched">
      <h4>State</h4>
      <div className="fg2-strip">
        {cells.map((cell, index) => {
          const flipping = move !== null && move !== undefined && (index === move || index === move + 1)
          return <span key={index} className={`fg2-cell${cell === '+' ? ' fg2-cell--plus' : ' fg2-cell--minus'}${flipping ? ' fg2-cell--flip' : ''}`}>{cell}</span>
        })}
      </div>
      {next && <p className="fg2-note">Flip at {move}: <code>{next}</code> (opponent to move)</p>}
    </section>
    <section aria-label="Search path">
      <h4>Recursion path ({path.length} deep)</h4>
      <div className="fg2-list">
        {path.length === 0 ? <span className="fg2-empty">not searching</span>
          : path.map((state, index) => <code key={`${index}-${state}`} className={index === path.length - 1 ? 'fg2-item fg2-item--current' : 'fg2-item'}>{state}</code>)}
      </div>
    </section>
    <section aria-label="Memo">
      <h4>Memo: {step.memoCount} state(s) solved</h4>
      <div className="fg2-list">
        {(step.recent ?? []).length === 0 ? <span className="fg2-empty">nothing stored yet</span>
          : step.recent.map(([state, value], index) => <span key={`${index}-${state}`} className={`fg2-memo ${value ? 'fg2-memo--win' : 'fg2-memo--lose'}`}>{state}: {value ? 'win' : 'lose'}</span>)}
      </div>
    </section>
    {step.result !== null && step.result !== undefined && <strong className={step.result ? 'fg2-yes' : 'fg2-no'}>first player wins: {String(step.result)}</strong>}
    <style>{`
      .fg2-scene{display:flex;flex-direction:column;gap:12px}
      .fg2-scene h4{margin:0 0 6px;font-size:12px}
      .fg2-strip,.fg2-list{display:flex;flex-wrap:wrap;gap:4px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .fg2-cell{display:inline-flex;align-items:center;justify-content:center;width:26px;height:30px;border-radius:5px;border:1px solid var(--border);font-weight:700;font-family:monospace}
      .fg2-cell--plus{background:#dbeafe;color:#1e40af}
      .fg2-cell--minus{background:#f3f4f6;color:#374151}
      .fg2-cell--flip{outline:3px solid #f59e0b;outline-offset:1px}
      .fg2-item{padding:4px 7px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .fg2-item--current{border:2px solid #3b82f6;background:#dbeafe;color:#0f172a;}
      .fg2-memo{padding:4px 7px;border-radius:4px;font-size:12px;border:1px solid var(--border)}
      .fg2-memo--win{background:#f0fdf4;color:#15803d}
      .fg2-memo--lose{background:#fef2f2;color:#b91c1c}
      .fg2-empty,.fg2-note{color:var(--text-muted);font-size:12px;margin:4px 0 0}
      .fg2-yes{color:#15803d}
      .fg2-no{color:#b91c1c}
    `}</style>
  </div>
}
