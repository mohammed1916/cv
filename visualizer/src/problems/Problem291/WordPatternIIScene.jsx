// Unique scene for Problem 291: the text as a strip, the piece currently tried for the active
// pattern letter, and the one-to-one mapping built so far. Reads only the frame it is given.
export default function WordPatternIIScene({ run, step }) {
  const chars = [...run.input.text]
  const start = step.j ?? 0
  const piece = step.candidate ?? ''
  const pieceEnd = start + piece.length
  const mapped = Object.entries(step.mapping)
  return <div className="wp2-scene">
    <section aria-label="Pattern">
      <h4>Pattern position</h4>
      <div className="wp2-pattern">
        {[...run.input.pattern].map((letter, index) => (
          <span key={index} className={`wp2-letter${index === step.i ? ' wp2-letter--current' : index < (step.i ?? 0) ? ' wp2-letter--done' : ''}`}>{letter}</span>
        ))}
      </div>
    </section>
    <section aria-label="Text strip">
      <h4>Text (position {start} of {chars.length})</h4>
      <div className="wp2-strip">
        {chars.map((char, index) => {
          const cls = index < start ? 'wp2-char--used' : index < pieceEnd ? 'wp2-char--piece' : 'wp2-char'
          return <span key={index} className={cls}>{char}</span>
        })}
      </div>
    </section>
    <section aria-label="Mapping so far">
      <h4>Mapping</h4>
      <div className="wp2-map">
        {mapped.length === 0 ? <span className="wp2-empty">empty</span>
          : mapped.map(([letter, word]) => <span key={letter}><b>{letter}</b> → {word}</span>)}
      </div>
    </section>
    {step.result !== null && step.result !== undefined && <strong className={step.result ? 'wp2-yes' : 'wp2-no'}>matches: {String(step.result)}</strong>}
    <style>{`
      .wp2-scene{display:flex;flex-direction:column;gap:12px}
      .wp2-scene h4{margin:0 0 6px;font-size:12px}
      .wp2-pattern,.wp2-strip,.wp2-map{display:flex;flex-wrap:wrap;gap:4px;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .wp2-letter{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-weight:700}
      .wp2-letter--current{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .wp2-letter--done{opacity:.6}
      .wp2-strip span{padding:3px 5px;border-radius:3px;font-family:monospace;font-size:14px}
      .wp2-char{border:1px solid var(--border)}
      .wp2-char--used{color:var(--text-muted);opacity:.6}
      .wp2-char--piece{background:#fef3c7;border:2px solid #f59e0b;font-weight:700;color:#0f172a;}
      .wp2-map span{padding:4px 8px;border:1px solid var(--border);border-radius:5px;font-size:12px}
      .wp2-empty{color:var(--text-muted);font-size:12px}
      .wp2-yes{color:#15803d}
      .wp2-no{color:#b91c1c}
    `}</style>
  </div>
}
