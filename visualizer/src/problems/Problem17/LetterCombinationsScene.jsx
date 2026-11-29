import { KEYPAD } from './algorithm'

// Unique scene for Problem 17: keypad, current partial path and recorded results.
// It reads only the frame it is given, so seeking backward needs no history.
export default function LetterCombinationsScene({ run, step }) {
  const digits = run.input
  const latest = step.phase === 'record'
  return <div className="lc-scene">
    <section aria-label="Phone keypad">
      <h4>Phone keypad</h4>
      <div className="lc-keypad">
        {Object.entries(KEYPAD).map(([digit, letters]) => {
          const current = step.activeDigit === digit
          const used = digits.includes(digit)
          return <div key={digit} className={`lc-key${current ? ' lc-key--current' : ''}${used ? ' lc-key--used' : ''}`}>
            <strong>{digit}</strong>
            <span>{[...letters].map(letter => <b key={letter} className={current && step.activeChar === letter ? 'lc-letter--chosen' : ''}>{letter}</b>)}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current path">
      <h4>Current path</h4>
      <div className="lc-path">
        {step.path.length === 0 ? <span className="lc-empty">empty</span>
          : step.path.map((letter, index) => <span key={`${index}-${letter}`} className="lc-letter">{letter}</span>)}
      </div>
    </section>
    <section aria-label="Recorded combinations">
      <h4>Results ({step.res.length} of {run.result.length})</h4>
      <div className="lc-results">
        {step.res.length === 0 ? <span className="lc-empty">none recorded yet</span>
          : step.res.map((text, index) => <span key={text} className={latest && index === step.res.length - 1 ? 'lc-result lc-result--new' : 'lc-result'}>{text}</span>)}
      </div>
    </section>
    <style>{`
      .lc-scene{display:flex;flex-direction:column;gap:12px}
      .lc-scene h4{margin:0 0 6px;font-size:12px}
      .lc-keypad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
      .lc-key{padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center;font-size:12px}
      .lc-key--used{border-color:#0ea5e9}
      .lc-key--current{background:#dbeafe;color:#0f172a;}
      .lc-key span{display:flex;gap:2px;justify-content:center}
      .lc-key b{padding:1px 3px;border-radius:3px;background:#f3f4f6;color:#111827}
      .lc-letter--chosen{background:#fbbf24!important;color:#0f172a;}
      .lc-path,.lc-results{display:flex;gap:4px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .lc-path .lc-letter{padding:6px 10px;border:1px solid #0ea5e9;border-radius:4px;background:#dbeafe;color:#1e40af;font-weight:700}
      .lc-result{padding:6px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .lc-result--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .lc-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
