// Unique scene for Problem 271: the input words, the encoded string built one chunk at a time,
// the decode cursor and hash position, and the words decoded so far. It reads only the frame and the run.
export default function EncodeDecodeScene({ run, step }) {
  const encodedShown = run.encoded.slice(0, step.shown)
  const { highlight, cursor, hashAt } = step
  const decoded = run.result.slice(0, step.decoded)
  const inHighlight = index => highlight && index >= highlight.start && index < highlight.start + highlight.length
  return <div className="ed-scene">
    <section aria-label="Input words">
      <h4>Input list</h4>
      <div className="ed-row">
        {run.input.length === 0 ? <span className="ed-empty">empty list</span>
          : run.input.map((text, index) => <span key={index}
            className={`ed-chip${step.word === index ? ' ed-chip--active' : ''}`}>{text === '' ? '""' : `"${text}"`}</span>)}
      </div>
    </section>
    <section aria-label="Encoded string">
      <h4>Encoded string ({run.encoded.length} characters)</h4>
      <div className="ed-row ed-chars">
        {encodedShown.length === 0 ? <span className="ed-empty">empty</span>
          : encodedShown.split('').map((char, index) => <span key={index}
            className={[
              'ed-char',
              inHighlight(index) ? 'ed-char--hl' : '',
              cursor !== null && index === cursor ? 'ed-char--cursor' : '',
              hashAt !== null && index === hashAt ? 'ed-char--hash' : '',
            ].filter(Boolean).join(' ')}>{char === ' ' ? ' ' : char}</span>)}
      </div>
      {cursor !== null && <p className="ed-note">Cursor at {cursor}{hashAt !== null ? `, next # at ${hashAt}` : ''}. Outlined: cursor. Amber: the #.</p>}
    </section>
    <section aria-label="Decoded so far">
      <h4>Decoded so far ({decoded.length} of {run.result.length})</h4>
      <div className="ed-row">
        {decoded.length === 0 ? <span className="ed-empty">none yet</span>
          : decoded.map((text, index) => <span key={index} className="ed-chip ed-chip--decoded">{text === '' ? '""' : `"${text}"`}</span>)}
      </div>
    </section>
    <style>{`
      .ed-scene{display:flex;flex-direction:column;gap:12px}
      .ed-scene h4{margin:0 0 6px;font-size:12px}
      .ed-row{display:flex;flex-wrap:wrap;gap:4px;min-height:30px;padding:6px;border-radius:4px;background:var(--surface,#f8fafc)}
      .ed-chip{padding:4px 8px;border:1px solid var(--border,#cbd5e1);border-radius:4px;font-size:12px}
      .ed-chip--active{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .ed-chip--decoded{background:#dcfce7;border-color:#22c55e;color:#166534}
      .ed-char{min-width:14px;padding:3px 2px;border-radius:3px;text-align:center;font-family:ui-monospace,monospace;font-size:13px;background:#f1f5f9;color:#0f172a;}
      .ed-char--hl{background:#ddd6fe;font-weight:700;color:#0f172a;}
      .ed-char--cursor{outline:2px solid #0ea5e9}
      .ed-char--hash{background:#fde68a;font-weight:700;color:#0f172a;}
      .ed-note{margin:4px 0 0;font-size:12px;color:var(--text-muted,#6b7280)}
      .ed-empty{font-size:12px;color:var(--text-muted,#6b7280)}
    `}</style>
  </div>
}
