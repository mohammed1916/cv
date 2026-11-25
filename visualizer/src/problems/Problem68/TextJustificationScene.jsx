// Unique scene for Problem 68: the word strip (finished, buffered, being checked, pending),
// the line buffer's width budget, and the finished lines drawn against the maxWidth ruler.
// It reads only the frame it is given, so seeking backward needs no history.
export default function TextJustificationScene({ run, step }) {
  const { words, maxWidth } = run.input
  const bufferStart = step.placed
  const bufferEnd = step.placed + step.cur.length
  const bufferWidth = step.cur.reduce((sum, w) => sum + w.length, 0) + Math.max(0, step.cur.length - 1)
  const trying = step.phase === 'close_line' && step.trying != null
  return <div className="tj-scene">
    <section aria-label="Word strip">
      <h4>Words in order</h4>
      <div className="tj-words">
        {words.map((word, index) => {
          const cls = index < bufferStart ? 'tj-word--done'
            : index < bufferEnd ? 'tj-word--buffer'
              : trying && index === step.index ? 'tj-word--trying' : 'tj-word--pending'
          return <span key={index} className={`tj-word ${cls}`}>{word}</span>
        })}
      </div>
    </section>
    <section aria-label="Line buffer" className="tj-budget">
      <div className="tj-budget-head">
        <span>Line buffer: {step.cur.length === 0 ? 'empty' : step.cur.join(' ')}</span>
        <span>{bufferWidth} / {maxWidth} columns</span>
      </div>
      <div className="tj-bar"><i style={{ width: `${Math.min(100, (bufferWidth / maxWidth) * 100)}%` }} /></div>
      {trying && <small>Trying "{step.trying}": {step.projected} columns {step.overflow ? 'overflows, so close the line' : 'still fits'}</small>}
    </section>
    <p className="tj-message">{step.message}</p>
    {step.produced != null && <section aria-label="Justified line" className="tj-produced">
      <h4>{step.phase === 'justify' ? 'Justified line' : 'Latest line'}</h4>
      <pre className="tj-line">{step.produced}</pre>
      {step.gaps.length > 0 && <small>Gap sizes, left to right: {step.gaps.join(', ')}</small>}
      {step.gaps.length === 0 && step.produced && <small>Left-justified, {step.trailing} trailing space(s).</small>}
    </section>}
    <section aria-label="Finished lines">
      <h4>Finished lines ({step.lines.length})</h4>
      <div className="tj-ruler" style={{ '--w': maxWidth }}>
        {step.lines.length === 0 ? <small>none yet</small>
          : step.lines.map((line, index) => <pre key={index} className="tj-line">{line}</pre>)}
      </div>
    </section>
    <style>{`
      .tj-scene{display:flex;flex-direction:column;gap:12px}
      .tj-scene h4{margin:0 0 6px;font-size:12px}
      .tj-words{display:flex;flex-wrap:wrap;gap:6px}
      .tj-word{padding:4px 8px;border-radius:6px;border:2px solid var(--border);font:600 13px monospace;background:var(--surface)}
      .tj-word--done{background:#e5e7eb;color:#6b7280;border-color:#d1d5db}
      .tj-word--buffer{background:#dbeafe;border-color:#0ea5e9;color:#0c4a6e}
      .tj-word--trying{background:#fef3c7;border-color:#f59e0b;color:#92400e}
      .tj-word--pending{color:var(--text)}
      .tj-budget{display:flex;flex-direction:column;gap:6px;font-size:12px}
      .tj-budget-head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
      .tj-bar{height:10px;border-radius:5px;background:var(--surface2);overflow:hidden;border:1px solid var(--border)}
      .tj-bar i{display:block;height:100%;background:#3b82f6}
      .tj-message{margin:0;font-size:13px}
      .tj-produced{display:flex;flex-direction:column;gap:4px}
      .tj-produced small,.tj-ruler small{color:var(--text-muted);font-size:12px}
      .tj-line{margin:0;padding:6px 8px;border-radius:4px;background:var(--surface);border:1px solid var(--border);font:600 13px/1.4 monospace;white-space:pre;overflow-x:auto;max-width:100%}
      .tj-ruler{display:flex;flex-direction:column;gap:4px}
    `}</style>
  </div>
}
