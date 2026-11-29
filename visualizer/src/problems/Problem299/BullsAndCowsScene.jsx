// Unique scene for Problem 299: the secret and guess digits side by side with bull and cow marks,
// and the ten digit tallies of unmatched secret digits that pass two spends.
export default function BullsAndCowsScene({ step }) {
  const digits = (text, role) => [...text].map((digit, index) => {
    const mark = step.marks[index]
    const scanning = step.pointer === index
    const markClass = mark === 'bull' ? 'bull' : mark === 'cow' ? 'cow' : mark === 'miss' ? 'miss' : mark === 'tallied' ? 'tallied' : 'open'
    return <span key={`${role}-${index}`} className={`p299-digit p299-digit--${markClass}${scanning ? ' p299-digit--scan' : ''}`}>{digit}</span>
  })

  return <div className="p299-scene">
    <section aria-label="Comparison">
      <h4>Comparison (bull = right digit, right place; cow = right digit, wrong place)</h4>
      <div className="p299-row"><label>secret</label><div className="p299-digits">{digits(step.secret, 'secret')}</div></div>
      <div className="p299-row"><label>guess</label><div className="p299-digits">{digits(step.guess, 'guess')}</div></div>
      <div className="p299-legend">
        <span><i className="p299-sw p299-sw--bull" /> bull</span>
        <span><i className="p299-sw p299-sw--cow" /> cow</span>
        <span><i className="p299-sw p299-sw--tallied" /> secret digit tallied</span>
        <span><i className="p299-sw p299-sw--miss" /> guess digit unmatched</span>
      </div>
    </section>

    <section aria-label="Counters">
      <h4>Counters</h4>
      <p className="p299-counts">bulls <strong>{step.bulls}</strong> · cows <strong>{step.cows}</strong></p>
    </section>

    <section aria-label="Unmatched secret tally">
      <h4>Unmatched secret tally (digit: spare count)</h4>
      <div className="p299-tally">
        {step.counts.map((count, digit) => (
          <div key={digit} className={`p299-tally-cell${count > 0 ? ' p299-tally-cell--on' : ''}`}>
            <span>{digit}</span><b>{count}</b>
          </div>
        ))}
      </div>
    </section>

    <style>{`
      .p299-scene{display:flex;flex-direction:column;gap:12px}
      .p299-scene h4{margin:0 0 6px;font-size:12px}
      .p299-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
      .p299-row label{width:52px;font-size:12px;color:var(--text-muted,#6b7280)}
      .p299-digits{display:flex;flex-wrap:wrap;gap:4px}
      .p299-digit{width:26px;height:28px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border,#d1d5db);border-radius:4px;font-family:ui-monospace,monospace;font-weight:700;font-size:13px}
      .p299-digit--bull{background:#bbf7d0;border-color:#16a34a;color:#14532d}
      .p299-digit--cow{background:#fde68a;border-color:#d97706;color:#78350f}
      .p299-digit--tallied{background:#e0f2fe;border-color:#0284c7;color:#0f172a;}
      .p299-digit--miss{background:#f3f4f6;color:var(--text-muted,#6b7280)}
      .p299-digit--scan{outline:2px solid #7c3aed;outline-offset:1px}
      .p299-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:11px;color:var(--text-muted,#6b7280)}
      .p299-sw{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:3px;vertical-align:middle}
      .p299-sw--bull{background:#bbf7d0;border:1px solid #16a34a;color:#0f172a;}
      .p299-sw--cow{background:#fde68a;border:1px solid #d97706;color:#0f172a;}
      .p299-sw--tallied{background:#e0f2fe;border:1px solid #0284c7;color:#0f172a;}
      .p299-sw--miss{background:#f3f4f6;border:1px solid #9ca3af;color:#0f172a;}
      .p299-counts{margin:0;font-size:13px}
      .p299-tally{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
      .p299-tally-cell{border:1px solid var(--border,#d1d5db);border-radius:4px;padding:4px;text-align:center;font-size:12px;display:flex;justify-content:space-between}
      .p299-tally-cell--on{border-color:#0284c7;background:#e0f2fe;color:#0f172a;}
      .p299-tally-cell b{font-weight:700}
    `}</style>
  </div>
}
