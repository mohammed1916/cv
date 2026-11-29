// Unique scene for Problem 242: both strings with the current letter, and the letter-count table with bars.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ValidAnagramScene({ step }) {
  const keys = Array.from(new Set([...step.s, ...step.t, ...Object.keys(step.count)])).sort()
  const maxAbs = Math.max(1, ...Object.values(step.count).map(value => Math.abs(value)))
  const word = (text, which) => <div className="va-word" aria-label={`string ${which}`}>
    <span className="va-name">{which}</span>
    <div className="va-chars">
      {[...text].map((letter, index) => {
        const active = step.which === which && step.idx === index
        return <span key={index} className={`va-char${active ? ' va-char--active' : ''}${active && step.result === false ? ' va-char--fail' : ''}`}>{letter}</span>
      })}
      {text.length === 0 ? <span className="va-empty">empty string</span> : null}
    </div>
  </div>
  return <div className="va-scene">
    <section aria-label="Strings">
      <h4>Strings</h4>
      {word(step.s, 's')}
      {word(step.t, 't')}
      <p className="va-note">{step.s.length !== step.t.length ? 'Lengths differ.' : `Length ${step.s.length} each.`}</p>
    </section>
    <section aria-label="Count map">
      <h4>count[ ] (net count, negative is red)</h4>
      {keys.length === 0 ? <span className="va-empty">map is empty</span> : keys.map(key => {
        const value = step.count[key] ?? 0
        const width = Math.round((Math.abs(value) / maxAbs) * 100)
        const active = step.letter === key
        return <div key={key} className={`va-row${active ? ' va-row--active' : ''}${value < 0 ? ' va-row--neg' : ''}`}>
          <span className="va-key">'{key}'</span>
          <span className="va-bar"><span style={{ width: `${width}%` }} /></span>
          <span className="va-val">{value}</span>
        </div>
      })}
    </section>
    <p className={`va-status${step.result === true ? ' va-status--ok' : step.result === false ? ' va-status--fail' : ''}`} role="status">
      {step.result === null ? 'Counting…' : step.result ? 'Result: true (anagrams)' : 'Result: false'}
    </p>
    <style>{`
      .va-scene{display:flex;flex-direction:column;gap:12px}
      .va-scene h4{margin:0 0 6px;font-size:12px}
      .va-word{display:flex;align-items:center;gap:8px;margin-bottom:6px}
      .va-name{font-family:monospace;font-size:12px;width:14px;color:var(--text-muted)}
      .va-chars{display:flex;flex-wrap:wrap;gap:3px}
      .va-char{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:26px;border:1px solid var(--border);border-radius:4px;background:var(--surface);font-family:monospace}
      .va-char--active{background:#fbbf24;border-color:#b45309;font-weight:700;color:#0f172a;}
      .va-char--fail{background:#fca5a5;border-color:#b91c1c;color:#0f172a;}
      .va-row{display:grid;grid-template-columns:40px 1fr 36px;gap:8px;align-items:center;font-family:monospace;font-size:12px;padding:2px 4px;border-radius:4px}
      .va-row--active{background:#fef3c7;color:#0f172a;}
      .va-row--neg .va-val{color:#b91c1c;font-weight:700}
      .va-bar{height:10px;background:var(--surface);border:1px solid var(--border);border-radius:3px;overflow:hidden}
      .va-bar span{display:block;height:100%;background:#22c55e}
      .va-row--neg .va-bar span{background:#dc2626}
      .va-val{text-align:right}
      .va-empty{color:var(--text-muted);font-size:12px}
      .va-note{margin:4px 0 0;font-size:11px;color:var(--text-muted)}
      .va-status{margin:0;padding:8px 10px;border-radius:6px;background:var(--surface);font-weight:600;font-size:13px}
      .va-status--ok{background:#dcfce7;color:#166534}
      .va-status--fail{background:#fee2e2;color:#991b1b}
    `}</style>
  </div>
}
