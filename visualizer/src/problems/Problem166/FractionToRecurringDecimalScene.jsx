// Unique scene for Problem 166: the growing decimal string with digit positions, and a
// remainder table that shows where each remainder was first seen. A repeat is named in text.
export default function FractionToRecurringDecimalScene({ run, step }) {
  const { numerator, denominator, text, remainder, seen } = step
  const dotAt = text.indexOf('.')
  const digits = dotAt === -1 ? [] : [...text.slice(dotAt + 1).replace(/[()]/g, '')]
  return <div className="fr-scene">
    <p className="fr-equation" aria-label="Division">{numerator} ÷ {denominator}</p>
    <div className="fr-text" aria-label="Decimal so far">
      {[...text].map((char, index) => {
        return <span key={index} className={`fr-char${char === '(' || char === ')' ? ' fr-char--paren' : ''}${step.phase === 'digit' && index === text.length - 1 ? ' fr-char--new' : ''}`}>{char}</span>
      })}
      {step.phase === 'cycle' || step.phase === 'done' ? null : <span className="fr-caret">▌</span>}
    </div>
    {remainder != null && <p className="fr-remainder" role="status">Current remainder: <b>{remainder}</b></p>}
    <div className="fr-table" aria-label="Remainders seen">
      <strong>Remainders seen ({seen.length})</strong>
      {seen.length === 0 ? <span className="fr-empty"> none yet</span> : (
        <div className="fr-rows">
          {seen.map((entry, index) => {
            const digitIndex = entry.position - dotAt - 1
            const repeated = step.phase === 'cycle' && entry.remainder === remainder
            return <span key={index} className={`fr-row${repeated ? ' fr-row--repeat' : ''}`}>
              remainder {entry.remainder} → digit {digits[digitIndex] ?? '?'} (position {digitIndex})
            </span>
          })}
        </div>
      )}
    </div>
    <p className="fr-note" role="status">{step.message}</p>
    <p className="fr-note">Visual limit: this view traces denominators up to 1000 in absolute value.</p>
    <style>{`
      .fr-scene{display:flex;flex-direction:column;gap:10px}
      .fr-equation{margin:0;font-size:14px;font-weight:700}
      .fr-text{font-family:ui-monospace,monospace;font-size:20px;padding:10px;border-radius:6px;background:var(--surface);border:1px solid var(--border);min-height:40px;word-break:break-all}
      .fr-char--paren{color:#7c3aed;font-weight:700}
      .fr-char--new{background:#fde68a;border-radius:3px;color:#0f172a;}
      .fr-caret{color:#0ea5e9;animation:none}
      .fr-remainder,.fr-note{margin:0;font-size:13px}
      .fr-table strong{font-size:12px}
      .fr-rows{display:flex;flex-direction:column;gap:4px;margin-top:4px;font-size:12px;font-family:ui-monospace,monospace}
      .fr-row{padding:3px 6px;border:1px solid var(--border);border-radius:4px}
      .fr-row--repeat{border:2px solid #7c3aed;background:#f5f3ff;font-weight:700;color:#0f172a;}
      .fr-empty,.fr-note{color:var(--text-muted)}
    `}</style>
  </div>
}
