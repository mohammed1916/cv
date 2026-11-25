// Unique scene for Problem 557: the word pieces after splitting, the word being reversed,
// and the output list collected so far. It reads only the frame it is given.
export default function ReverseWordsScene({ run, step }) {
  const { words, index, word, reversed, reversedWords } = step
  const total = words.length
  return <div className="rw-scene">
    <section aria-label="Input string">
      <h4>Input</h4>
      <div className="rw-input">"{run.input}"</div>
    </section>
    <section aria-label="Word pieces">
      <h4>Pieces after splitting at spaces ({total})</h4>
      <div className="rw-row">
        {words.map((piece, position) => {
          const state = position === index ? ' rw-chip--active' : position < index ? ' rw-chip--past' : ''
          return <span key={position} className={`rw-chip${state}`}>
            <small>[{position}]</small>{piece === '' ? <em>(empty)</em> : piece}
          </span>
        })}
      </div>
    </section>
    <section aria-label="Current word">
      <h4>Current word</h4>
      {word === null
        ? <span className="rw-empty">{step.phase === 'join' || step.phase === 'done' ? 'all words processed' : 'no word selected yet'}</span>
        : <div className="rw-pair">
            <span className="rw-chip rw-chip--active">{word === '' ? '(empty)' : word}</span>
            <span aria-hidden="true">→</span>
            <span className={`rw-chip${reversed !== null ? ' rw-chip--result' : ''}`}>{reversed === null ? '…' : reversed === '' ? '(empty)' : reversed}</span>
          </div>}
    </section>
    <section aria-label="Collected output">
      <h4>Collected reversed words ({reversedWords.length} of {total})</h4>
      <div className="rw-row">
        {reversedWords.length === 0 ? <span className="rw-empty">none collected yet</span>
          : reversedWords.map((piece, position) => (
              <span key={position} className={`rw-chip rw-chip--result${step.phase === 'append' && position === reversedWords.length - 1 ? ' rw-chip--new' : ''}`}>
                {piece === '' ? '(empty)' : piece}
              </span>
            ))}
      </div>
    </section>
    {step.joined !== null && <section aria-label="Joined output">
      <h4>{step.phase === 'done' ? 'Result' : 'Joined so far'}</h4>
      <div className="rw-input rw-input--result">"{step.joined}"</div>
    </section>}
    <style>{`
      .rw-scene{display:flex;flex-direction:column;gap:12px}
      .rw-scene h4{margin:0 0 6px;font-size:12px}
      .rw-input{font-family:monospace;font-size:13px;word-break:break-all;padding:8px;border-radius:4px;background:var(--surface);border:1px solid var(--border)}
      .rw-input--result{color:#15803d;font-weight:700}
      .rw-row,.rw-pair{display:flex;gap:6px;flex-wrap:wrap;align-items:center;min-height:30px}
      .rw-chip{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px;background:var(--surface2);color:var(--text)}
      .rw-chip small{display:block;font-size:9px;color:var(--text-muted)}
      .rw-chip--past{opacity:.6}
      .rw-chip--active{border:2px solid #f59e0b;background:#fef3c7;color:#111827}
      .rw-chip--result{border-color:#86efac;background:#f0fdf4;color:#15803d;font-weight:700}
      .rw-chip--new{border:2px solid #22c55e}
      .rw-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
