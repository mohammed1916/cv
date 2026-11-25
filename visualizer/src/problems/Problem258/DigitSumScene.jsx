// Unique scene for Problem 258: the current number's digits, the digit being added, the running
// total, and the chain of values produced so far. It reads only the frame it is given.
export default function DigitSumScene({ run, step }) {
  const single = step.num < 10
  return <div className="ds-scene">
    <section aria-label="Current number">
      <h4>Current number</h4>
      <div className="ds-digits">
        {step.digits.map((digit, index) => <span key={index}
          className={`ds-digit${index === step.index ? ' ds-digit--active' : ''}${index < step.index ? ' ds-digit--done' : ''}`}>{digit}</span>)}
      </div>
      <p className="ds-note">{single ? 'One digit left: this is the answer.' : 'Two or more digits: add them, then repeat.'}</p>
    </section>
    <section aria-label="Running digit sum">
      <h4>Running digit sum</h4>
      <div className="ds-total">{step.running === null ? '–' : step.running}</div>
    </section>
    <section aria-label="Chain of values">
      <h4>Values so far (input {run.input})</h4>
      <div className="ds-chain">
        {step.history.map((value, index) => <span key={index}
          className={`ds-value${index === step.history.length - 1 ? ' ds-value--latest' : ''}`}>{value}</span>)}
      </div>
    </section>
    {step.phase === 'done' && <strong className="ds-answer">Answer: {step.num}</strong>}
    <style>{`
      .ds-scene{display:flex;flex-direction:column;gap:12px}
      .ds-scene h4{margin:0 0 6px;font-size:12px}
      .ds-digits,.ds-chain{display:flex;gap:6px;flex-wrap:wrap}
      .ds-digit{min-width:30px;text-align:center;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-family:var(--font-mono, monospace);font-weight:700}
      .ds-digit--active{background:#fbbf24;border-color:#d97706;color:#111827}
      .ds-digit--done{background:#dbeafe;border-color:#0ea5e9;color:#1e40af}
      .ds-total{font-size:26px;font-weight:700}
      .ds-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .ds-value{padding:4px 8px;border-radius:4px;background:#f3f4f6;color:#111827;font-size:12px}
      .ds-value--latest{background:#dbeafe;color:#1e40af;font-weight:700}
      .ds-answer{font-size:15px;color:#15803d}
    `}</style>
  </div>
}
