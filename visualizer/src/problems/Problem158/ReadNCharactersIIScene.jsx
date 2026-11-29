// Unique scene for Problem 158: the file pointer, the leftover cache shared by calls, and each call's output.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ReadNCharactersIIScene({ run, step }) {
  const file = run.input.file
  const cells = [...file]
  const pulled = step.pos
  return <div className="rn2-scene">
    <section aria-label="File">
      <h4>File (read4 moves the pointer forward only)</h4>
      {cells.length === 0 ? <span className="rn2-empty">The file is empty.</span> : <div className="rn2-cells">
        {cells.map((ch, i) => <span key={i} className={`rn2-cell ${i < pulled ? 'rn2-cell--read' : 'rn2-cell--unread'}`}>{ch}</span>)}
      </div>}
      <p className="rn2-note">Pointer at {pulled} of {cells.length}. Characters left of the pointer have been pulled by read4.</p>
    </section>
    <section aria-label="Cache">
      <h4>Cache (leftovers waiting for the next character request)</h4>
      <div className="rn2-cells">
        {step.cache.length === 0 ? <span className="rn2-empty">empty</span>
          : [...step.cache].map((ch, i) => <span key={i} className="rn2-cell rn2-cell--cache">{ch}</span>)}
      </div>
    </section>
    <section aria-label="Current call">
      <h4>{step.call >= 0 ? `Call ${step.call + 1}: read(${step.n})` : 'No call yet'}</h4>
      <div className="rn2-cells">
        {step.out.length === 0 ? <span className="rn2-empty">output empty</span>
          : [...step.out].map((ch, i) => <span key={i} className={`rn2-cell rn2-cell--out${step.phase === 'take' && i >= step.out.length - step.take ? ' rn2-cell--take' : ''}`}>{ch}</span>)}
      </div>
      <p className="rn2-note">{step.out.length} of {step.n} characters for this call.</p>
    </section>
    <section aria-label="Returned results">
      <h4>Returned so far</h4>
      <div className="rn2-results">
        {step.results.length === 0 ? <span className="rn2-empty">none yet</span>
          : step.results.map((text, index) => <span key={index} className="rn2-result">call {index + 1}: {text === '' ? '(empty)' : text}</span>)}
      </div>
    </section>
    <style>{`
      .rn2-scene{display:flex;flex-direction:column;gap:12px}
      .rn2-scene h4{margin:0 0 6px;font-size:12px}
      .rn2-cells,.rn2-results{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:34px}
      .rn2-cell{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:28px;padding:0 4px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px}
      .rn2-cell--read{background:#f3f4f6;color:#374151}
      .rn2-cell--unread{color:#9ca3af}
      .rn2-cell--cache{border:2px solid #a855f7;background:#f3e8ff;color:#6b21a8;font-weight:700}
      .rn2-cell--out{border:1px solid #22c55e;background:#dcfce7;color:#166534;font-weight:700}
      .rn2-cell--take{border:2px solid #d97706;background:#fde68a;color:#0f172a;}
      .rn2-result{padding:4px 8px;border:1px solid #fb923c;border-radius:4px;background:#fff7ed;color:#9a3412;font-size:12px}
      .rn2-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .rn2-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
