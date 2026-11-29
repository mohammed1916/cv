// Unique scene for Repeated Substring Pattern: the string as character cells with the candidate
// prefix marked, the prefix copied n / len times beneath it, and a row of every tried length.
// Reads only the frame it is given.
export default function RepeatedSubstringScene({ run, step }) {
  const chars = [...step.s]
  const len = step.length ?? 0
  const copies = step.pattern ? step.n / len : 0
  return <div className="rs-scene">
    <section aria-label="Original string">
      <h4>String s (length {step.n})</h4>
      <div className="rs-cells">
        {chars.map((ch, index) => {
          const inPattern = len > 0 && index < len && step.pattern
          return <span key={index} className={`rs-cell${inPattern ? ' rs-cell--pattern' : ''}`}>{ch}</span>
        })}
      </div>
    </section>
    {step.pattern && <section aria-label="Pattern rebuilt">
      <h4>Pattern "{step.pattern}" copied {copies} time{copies === 1 ? '' : 's'}</h4>
      <div className="rs-copies">
        {Array.from({ length: Math.min(copies, 8) }).map((_, index) => <span key={index} className="rs-copy">{step.pattern}</span>)}
        {copies > 8 && <span className="rs-more">+{copies - 8} more</span>}
      </div>
      <p className={`rs-verdict ${step.found ? 'rs-verdict--yes' : step.rebuilt !== null && step.rebuilt !== step.s ? 'rs-verdict--no' : ''}`}>
        {step.found ? 'Rebuilt string equals s.' : step.phase === 'compare' ? 'Rebuilt string differs from s.' : 'Rebuilding...'}
      </p>
    </section>}
    <section aria-label="Lengths tried">
      <h4>Lengths tried</h4>
      <div className="rs-tried">
        {step.tried.length === 0 ? <span className="rs-empty">none yet</span>
          : step.tried.map(entry => <span key={entry.length} className={`rs-chip rs-chip--${entry.status}`}>
            {entry.length}: {entry.status === 'skipped' ? 'not a divisor' : entry.status === 'match' ? 'match' : 'mismatch'}
          </span>)}
      </div>
    </section>
    <style>{`
      .rs-scene{display:flex;flex-direction:column;gap:12px}
      .rs-scene h4{margin:0 0 6px;font-size:12px}
      .rs-cells,.rs-copies,.rs-tried{display:flex;gap:4px;flex-wrap:wrap;align-items:center}
      .rs-cell{min-width:22px;text-align:center;padding:4px 4px;border:1px solid #9ca3af;border-radius:4px;font-family:monospace;font-weight:700;background:#f3f4f6;color:#0f172a;}
      .rs-cell--pattern{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .rs-copy{padding:4px 8px;border:1px solid #2563eb;border-radius:4px;background:#dbeafe;color:#1e40af;font-family:monospace;font-weight:700}
      .rs-more,.rs-empty{font-size:12px;color:var(--text-muted)}
      .rs-verdict{font-size:12px;font-weight:700;margin:6px 0 0}
      .rs-verdict--yes{color:#15803d}
      .rs-verdict--no{color:#b91c1c}
      .rs-chip{padding:3px 8px;border-radius:999px;font-size:11px;font-weight:700;border:1px solid}
      .rs-chip--skipped{background:#f3f4f6;border-color:#9ca3af;color:#374151}
      .rs-chip--mismatch{background:#fee2e2;border-color:#f87171;color:#991b1b}
      .rs-chip--match{background:#dcfce7;border-color:#22c55e;color:#166534}
    `}</style>
  </div>
}
