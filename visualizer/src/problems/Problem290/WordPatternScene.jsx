// Unique scene for Problem 290: letters and words aligned in columns, plus the two bijection maps.
// It reads only the frame it is given, so seeking backward needs no history.
export default function WordPatternScene({ run, step }) {
  const letters = [...run.input.pattern]
  const words = step.words
  const aligned = letters.length === words.length
  const current = step.index
  return <div className="wp-scene">
    <section aria-label="Pattern aligned with words">
      <h4>Pattern and words</h4>
      {aligned ? <div className="wp-columns">
        {letters.map((letter, index) => {
          const isCurrent = index === current
          const isDone = current !== null && index < current
          return <div key={index} className={`wp-col${isCurrent ? ' wp-col--current' : ''}${isDone ? ' wp-col--done' : ''}`}>
            <b>{letter}</b>
            <span>{words[index]}</span>
          </div>
        })}
      </div> : <p className="wp-note">Lengths differ: {letters.length} letter(s) and {words.length} word(s).</p>}
    </section>
    <div className="wp-maps">
      <section aria-label="Letter to word map">
        <h4>Letter → word</h4>
        <div className="wp-map">
          {Object.keys(step.forward).length === 0 ? <span className="wp-empty">empty</span>
            : Object.entries(step.forward).map(([letter, word]) => <span key={letter}><b>{letter}</b> → {word}</span>)}
        </div>
      </section>
      <section aria-label="Word to letter map">
        <h4>Word → letter</h4>
        <div className="wp-map">
          {Object.keys(step.reverse).length === 0 ? <span className="wp-empty">empty</span>
            : Object.entries(step.reverse).map(([word, letter]) => <span key={word}>{word} → <b>{letter}</b></span>)}
        </div>
      </section>
    </div>
    {step.result !== null && <strong className={`wp-result${step.result ? ' wp-result--yes' : ' wp-result--no'}`}>
      matches: {String(step.result)}
    </strong>}
    <style>{`
      .wp-scene{display:flex;flex-direction:column;gap:12px}
      .wp-scene h4{margin:0 0 6px;font-size:12px}
      .wp-columns{display:flex;flex-wrap:wrap;gap:6px}
      .wp-col{display:flex;flex-direction:column;align-items:center;min-width:56px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .wp-col b{font-size:16px}
      .wp-col span{font-size:12px;color:var(--text-muted)}
      .wp-col--done{opacity:.7}
      .wp-col--current{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .wp-maps{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
      .wp-map{display:flex;flex-wrap:wrap;gap:6px;min-height:28px;padding:6px;border-radius:4px;background:var(--surface)}
      .wp-map span{padding:4px 8px;border:1px solid var(--border);border-radius:5px;font-size:12px}
      .wp-empty,.wp-note{color:var(--text-muted);font-size:12px}
      .wp-result{font-size:13px}
      .wp-result--yes{color:#15803d}
      .wp-result--no{color:#b91c1c}
    `}</style>
  </div>
}
