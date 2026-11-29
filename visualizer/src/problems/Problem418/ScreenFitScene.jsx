// Unique scene for Problem 418: the sentence with the next word, the current screen row drawn character by character,
// the most recent rows and the completed-sentence count. It reads only the frame it is given.
export default function ScreenFitScene({ run, step }) {
  const { sentence, rows, cols } = run.input
  const text = step.rowWords.join(' ')
  const remainingCells = Math.max(0, cols - text.length)
  return <div className="sf-scene">
    <section aria-label="Sentence">
      <h4>Sentence words (next word outlined)</h4>
      <div className="sf-words">
        {sentence.map((word, index) => (
          <span key={index} className={`sf-word${index === step.idx && step.phase !== 'done' ? ' sf-word--next' : ''}`}>{word}</span>
        ))}
      </div>
    </section>
    <section aria-label="Current row">
      <h4>Row {step.row != null ? step.row + 1 : '—'} of {rows}: {step.remaining} of {cols} columns free</h4>
      <div className="sf-screen" style={{ gridTemplateColumns: `repeat(${cols}, minmax(10px, 1fr))` }}>
        {Array.from({ length: cols }, (_, column) => {
          const char = text[column]
          const classes = ['sf-cell']
          if (char === ' ') classes.push('sf-cell--space')
          else if (char !== undefined) classes.push('sf-cell--filled')
          return <span key={column} className={classes.join(' ')}>{char === ' ' ? '' : char ?? ''}</span>
        })}
      </div>
      <p className="sf-legend">Filled = characters of words already placed in this row. Free columns: {remainingCells}.</p>
    </section>
    <section aria-label="Recent rows">
      <h4>Recent rows</h4>
      {step.recent.length === 0 ? <p className="sf-empty">No completed rows yet.</p> : (
        <ol className="sf-rows">
          {step.recent.map(entry => (
            <li key={entry.row}><code>{entry.text || '(empty)'}</code><small> {entry.remaining} free</small></li>
          ))}
        </ol>
      )}
    </section>
    <div className="sf-count"><span>Completed sentences</span><strong>{step.count}</strong></div>
    <style>{`
      .sf-scene{display:flex;flex-direction:column;gap:12px}
      .sf-scene h4{margin:0 0 6px;font-size:12px}
      .sf-words{display:flex;gap:6px;flex-wrap:wrap}
      .sf-word{padding:5px 9px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-weight:600;font-size:12px}
      .sf-word--next{border:2px solid #84cc16;background:#ecfccb;color:#365314}
      .sf-screen{display:grid;gap:2px;padding:6px;border:2px solid var(--border);border-radius:6px;background:var(--surface2)}
      .sf-cell{display:flex;align-items:center;justify-content:center;min-height:22px;border-radius:2px;border:1px solid var(--border);font-family:monospace;font-size:11px;background:var(--surface)}
      .sf-cell--filled{background:#dbeafe;border-color:#0284c7;color:#0c4a6e;font-weight:700}
      .sf-cell--space{background:#f3f4f6;color:#0f172a;}
      .sf-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .sf-rows{margin:0;padding-left:18px;font-size:12px}
      .sf-rows code{font-family:monospace}
      .sf-rows small{color:var(--text-muted)}
      .sf-empty{margin:0;font-size:12px;color:var(--text-muted)}
      .sf-count{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:2px solid #65a30d;border-radius:6px;background:#f7fee7;color:#365314}
      .sf-count strong{font-size:22px;font-family:monospace}
    `}</style>
  </div>
}
