// Unique scene for Problem 306: the digit string split into first and second terms, the cursor
// where the next term is expected, the expected digits and the sequence found so far.
export default function AdditiveNumberScene({ step }) {
  const digits = [...step.num]
  const expectedEnd = step.expected === null ? null : step.cursor + step.expected.length
  const segment = index => {
    if (step.firstEnd === null) return 'plain'
    if (index < step.firstEnd) return 'first'
    if (index < step.secondEnd) return 'second'
    return 'rest'
  }
  const expectedClass = index => {
    if (step.expected === null || index < step.cursor || index >= expectedEnd) return ''
    return step.phase === 'mismatch' ? ' ad-digit--bad' : ' ad-digit--expect'
  }
  return <div className="ad-scene">
    <section aria-label="Digit string">
      <h4>Digits</h4>
      <div className="ad-digits">
        {digits.map((digit, index) => <span key={index}
          className={`ad-digit ad-digit--${segment(index)}${expectedClass(index)}${index === step.cursor && step.expected !== null ? ' ad-digit--cursor' : ''}`}>
          {digit}
        </span>)}
      </div>
      <p className="ad-legend">
        Blue: first term. Green: second term. Amber: digits checked against the expected sum. Red: mismatch. Cursor marks the next position.
      </p>
    </section>
    <section aria-label="Current pair">
      <h4>Current pair</h4>
      <p className="ad-pair">
        first <b>{step.first || '-'}</b> · second <b>{step.second || '-'}</b>
        {step.expected !== null && <> · expected next <b>{step.expected}</b> at position {step.cursor}</>}
      </p>
    </section>
    <section aria-label="Sequence found">
      <h4>Sequence found</h4>
      <div className="ad-terms">
        {step.terms.length === 0 ? <span className="ad-empty">none yet</span>
          : step.terms.map((term, index) => <span key={index} className="ad-term">{term}</span>)}
      </div>
    </section>
    <section aria-label="Result">
      <p className="ad-result">{step.valid === null ? 'Result pending' : `Valid additive sequence: ${step.valid}`}</p>
    </section>
    <style>{`
      .ad-scene{display:flex;flex-direction:column;gap:12px}
      .ad-scene h4{margin:0 0 6px;font-size:12px}
      .ad-digits{display:flex;flex-wrap:wrap;gap:4px}
      .ad-digit{min-width:26px;padding:6px 4px;text-align:center;border:1px solid var(--border);border-radius:4px;font-weight:700;background:#f8fafc;color:#111827}
      .ad-digit--first{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .ad-digit--second{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .ad-digit--rest{background:#f1f5f9;color:#0f172a;}
      .ad-digit--expect{background:#fde68a;border-color:#b45309;color:#0f172a;}
      .ad-digit--bad{background:#fecaca;border-color:#dc2626;color:#0f172a;}
      .ad-digit--cursor{outline:2px solid #111827;outline-offset:1px}
      .ad-legend,.ad-pair{font-size:12px;margin:6px 0 0;color:var(--text-muted)}
      .ad-terms{display:flex;flex-wrap:wrap;gap:4px}
      .ad-term{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .ad-empty{color:var(--text-muted);font-size:12px}
      .ad-result{font-weight:700;margin:0}
    `}</style>
  </div>
}
