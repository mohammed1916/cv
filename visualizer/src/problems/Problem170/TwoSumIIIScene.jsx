// Unique scene for Problem 170: the counter as chips with copy counts, the candidate and its partner,
// and the answers returned so far. It reads only the frame it is given.
export default function TwoSumIIIScene({ run, step }) {
  const candidate = step.candidate
  const partnerStored = step.complement !== null && step.counts.some(([key]) => key === step.complement)
  return <div className="tsi-scene">
    <section aria-label="Stored numbers">
      <h4>Stored numbers (value × copies)</h4>
      <div className="tsi-chips">
        {step.counts.length === 0 ? <span className="tsi-empty">empty counter</span>
          : step.counts.map(([key, copies]) => {
            const isCandidate = candidate === key
            const isPartner = step.complement === key && partnerStored
            return <span key={key} className={`tsi-chip${isCandidate ? ' tsi-chip--candidate' : ''}${isPartner ? ' tsi-chip--partner' : ''}`}>
              {key}{copies > 1 ? ` × ${copies}` : ''}
            </span>
          })}
      </div>
      <p className="tsi-note">{step.op === null ? 'No call is running.' : `Call ${step.call} of ${run.input.length}: ${step.op}(${step.value})`}</p>
    </section>
    <section aria-label="Current pair check">
      <h4>Current pair check</h4>
      <dl className="tsi-facts">
        <dt>candidate</dt><dd>{candidate ?? '-'}</dd>
        <dt>partner</dt><dd>{step.complement ?? '-'}</dd>
        <dt>scanned</dt><dd>{step.scanned}</dd>
      </dl>
    </section>
    <section aria-label="Answers so far">
      <h4>find answers so far</h4>
      <div className="tsi-answers">
        {step.answers.length === 0 ? <span className="tsi-empty">no find calls yet</span>
          : step.answers.map((answer, index) => <span key={index}
            className={`tsi-answer tsi-answer--${answer ? 'true' : 'false'}`}>{String(answer)}</span>)}
      </div>
    </section>
    <style>{`
      .tsi-scene{display:flex;flex-direction:column;gap:12px}
      .tsi-scene h4{margin:0 0 6px;font-size:12px}
      .tsi-chips,.tsi-answers{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .tsi-chip{padding:6px 10px;border:1px solid var(--border);border-radius:999px;font-weight:700;font-variant-numeric:tabular-nums}
      .tsi-chip--candidate{background:#fbbf24;border-color:#b45309;color:#111827}
      .tsi-chip--partner{background:#86efac;border-color:#15803d;color:#14532d}
      .tsi-note{margin:4px 0 0;font-size:12px;color:var(--text-muted)}
      .tsi-facts{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:12px}
      .tsi-facts dt{color:var(--text-muted)}
      .tsi-facts dd{margin:0;font-weight:700}
      .tsi-answer{padding:6px 10px;border-radius:4px;font-weight:700;border:1px solid var(--border)}
      .tsi-answer--true{background:#f0fdf4;color:#15803d;border-color:#86efac}
      .tsi-answer--false{background:#fef2f2;color:#b91c1c;border-color:#fca5a5}
      .tsi-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
