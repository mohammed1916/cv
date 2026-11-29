// Unique scene for Problem 229: the array as tiles (current, processed, pending),
// the two vote slots, and the verification tally that decides each candidate.
export default function MajorityElementIiScene({ run, step }) {
  const nums = run.input
  const n = nums.length
  const threshold = (n / 3).toFixed(2)
  const slotText = (candidate, votes) => (candidate === null ? 'empty' : `${candidate} · ${votes} vote${votes === 1 ? '' : 's'}`)
  return <div className="me2-scene">
    <section aria-label="Array elements">
      <h4>Array (n = {n}; a value must occur more than {threshold} times)</h4>
      <div className="me2-tiles">
        {nums.map((value, index) => {
          const current = index === step.index
          const processed = index < step.processed
          const cls = current ? 'me2-tile me2-tile--current' : processed ? 'me2-tile me2-tile--done' : 'me2-tile'
          return <div key={index} className={cls} aria-label={`index ${index} value ${value}`}>
            <small>{index}</small>
            <strong>{value}</strong>
            <span>{current ? 'now' : processed ? 'seen' : ''}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Candidate slots">
      <h4>Candidate slots</h4>
      <div className="me2-slots">
        <div className={`me2-slot${step.phase === 'match' && step.cand1 !== null && step.value === step.cand1 ? ' me2-slot--hit' : ''}`}>
          <span>Slot 1</span><strong>{slotText(step.cand1, step.votes1)}</strong>
        </div>
        <div className={`me2-slot${step.phase === 'match' && step.cand2 !== null && step.value === step.cand2 ? ' me2-slot--hit' : ''}`}>
          <span>Slot 2</span><strong>{slotText(step.cand2, step.votes2)}</strong>
        </div>
      </div>
      {step.phase === 'cancel' && <p className="me2-cancel">Both slots lose one vote.</p>}
    </section>
    {step.checks.length > 0 && <section aria-label="Verification">
      <h4>Verification</h4>
      <ul className="me2-checks">
        {step.checks.map(check => <li key={check.value} className={check.keep ? 'me2-check--keep' : 'me2-check--drop'}>
          {check.value}: occurs {check.count} times, {check.keep ? 'kept' : 'discarded'}
        </li>)}
      </ul>
    </section>}
    <section aria-label="Result so far">
      <h4>Result</h4>
      <div className="me2-result">{step.result.length === 0 ? <span className="me2-empty">none yet</span> : step.result.join(', ')}</div>
    </section>
    <style>{`
      .me2-scene{display:flex;flex-direction:column;gap:12px}
      .me2-scene h4{margin:0 0 6px;font-size:12px}
      .me2-tiles{display:flex;flex-wrap:wrap;gap:6px}
      .me2-tile{min-width:44px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;text-align:center;font-size:12px;background:var(--surface)}
      .me2-tile small{display:block;color:var(--text-muted)}
      .me2-tile strong{display:block;font-size:14px}
      .me2-tile span{display:block;min-height:14px;font-size:10px;color:var(--text-muted)}
      .me2-tile--done{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .me2-tile--current{background:#fbbf24;border-color:#b45309;font-weight:700;color:#0f172a;}
      .me2-slots{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .me2-slot{padding:8px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:4px;font-size:12px}
      .me2-slot strong{font-size:14px}
      .me2-slot--hit{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .me2-cancel{margin:6px 0 0;font-size:12px;color:#b45309;font-weight:700}
      .me2-checks{margin:0;padding-left:18px;font-size:12px}
      .me2-check--keep{color:#15803d;font-weight:700}
      .me2-check--drop{color:#b91c1c}
      .me2-result{padding:6px 10px;border-radius:4px;background:var(--surface);font-weight:700;min-height:20px}
      .me2-empty{color:var(--text-muted);font-weight:400;font-size:12px}
    `}</style>
  </div>
}
