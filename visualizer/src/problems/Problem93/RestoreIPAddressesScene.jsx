// Unique scene for Problem 93: the indexed digits, the segment under test, the octets chosen so far and the results.
// It reads only the frame it is given.
export default function RestoreIPAddressesScene({ run, step }) {
  const s = run.input
  const inSegment = idx => step.segment !== null && step.start !== null && idx >= step.start && idx <= (step.end ?? step.start)
  const addressSoFar = step.parts.length === 0 ? '(empty)' : step.parts.join('.')
  return <div className="ip-scene">
    <section aria-label="Digits">
      <h4>Digits and index</h4>
      <div className="ip-row">
        {[...s].map((ch, idx) => {
          const cls = `ip-char${inSegment(idx) ? (step.valid === false ? ' ip-char--bad' : ' ip-char--seg') : ''}${step.start === idx ? ' ip-char--start' : ''}`
          return <div key={idx} className={cls}><b>{ch}</b><span>{idx}</span></div>
        })}
      </div>
    </section>
    <section aria-label="Octets chosen" className="ip-state">
      <span>Octets: <strong>{step.parts.length}/4</strong></span>
      <span>Current address: <strong>{addressSoFar}</strong></span>
      <span>Next index: <strong>{step.start ?? '-'}</strong></span>
      {step.segment !== null && <span>Segment: <strong>"{step.segment}"</strong> {step.valid === null ? '' : step.valid ? '(valid)' : '(invalid)'}</span>}
    </section>
    <section aria-label="Recorded addresses">
      <h4>Results ({step.result.length} of {run.result.length})</h4>
      <div className="ip-results">
        {step.result.length === 0 ? <span className="ip-empty">none recorded yet</span>
          : step.result.map((address, index) => <span key={address} className={index === step.result.length - 1 && step.phase === 'valid_ip' ? 'ip-result ip-result--new' : 'ip-result'}>{address}</span>)}
      </div>
    </section>
    <style>{`
      .ip-scene{display:flex;flex-direction:column;gap:12px}
      .ip-scene h4{margin:0 0 6px;font-size:12px}
      .ip-row{display:flex;flex-wrap:wrap;gap:5px}
      .ip-char{display:flex;flex-direction:column;align-items:center;min-width:28px;padding:5px 6px;border:1px solid var(--border);border-radius:6px;font-size:13px}
      .ip-char span{font-size:10px;color:var(--text-muted)}
      .ip-char--seg{background:#dbeafe;border:2px solid #0ea5e9;color:#0f172a;}
      .ip-char--start{outline:2px solid #f59e0b;outline-offset:1px}
      .ip-char--bad{background:#fee2e2;border:2px solid #ef4444;color:#0f172a;}
      .ip-state{display:flex;flex-wrap:wrap;gap:12px;font-size:12px}
      .ip-results{display:flex;flex-wrap:wrap;gap:6px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .ip-result{padding:5px 9px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:12px}
      .ip-result--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .ip-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
