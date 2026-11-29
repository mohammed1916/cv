// Unique scene for Problem 157: the hidden file as cells, the read4 chunk, and the answer built so far.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ReadNCharactersScene({ run, step }) {
  const file = run.input.file
  const cells = [...file]
  const copied = step.answer.length
  const needed = Math.max(0, step.n - copied)
  return <div className="rnc-scene">
    <section aria-label="File">
      <h4>File (read4 reads only through the pointer)</h4>
      {cells.length === 0 ? <span className="rnc-empty">The file is empty.</span> : <div className="rnc-cells">
        {cells.map((ch, i) => {
          const inChunk = i >= step.chunkFrom && i < step.chunkFrom + step.chunk.length
          const isCopied = i < copied
          const cls = [
            'rnc-cell',
            isCopied ? 'rnc-cell--copied' : i < step.pointer ? 'rnc-cell--read' : 'rnc-cell--unread',
            inChunk && step.phase !== 'start' ? 'rnc-cell--chunk' : '',
          ].join(' ')
          return <span key={i} className={cls} title={`index ${i}`}>{ch}</span>
        })}
        {step.pointer >= cells.length && <span className="rnc-eof">end</span>}
      </div>}
      <p className="rnc-pointer">Pointer at {step.pointer} of {cells.length}</p>
    </section>
    <section aria-label="Current read4 call">
      <h4>read4 buffer</h4>
      <div className="rnc-cells">
        {step.k === null ? <span className="rnc-empty">not called yet</span>
          : step.k === 0 ? <span className="rnc-empty">returned 0</span>
          : [...step.chunk].map((ch, i) => <span key={i} className={`rnc-cell rnc-cell--buf${step.phase === 'copy' && i < step.take ? ' rnc-cell--take' : ''}`}>{ch}</span>)}
      </div>
    </section>
    <section aria-label="Answer">
      <h4>Answer ({copied} of {step.n} needed{needed > 0 ? `, ${needed} more` : ', complete'})</h4>
      <div className="rnc-cells">
        {copied === 0 ? <span className="rnc-empty">empty</span>
          : [...step.answer].map((ch, i) => <span key={i} className="rnc-cell rnc-cell--answer">{ch}</span>)}
      </div>
    </section>
    <style>{`
      .rnc-scene{display:flex;flex-direction:column;gap:12px}
      .rnc-scene h4{margin:0 0 6px;font-size:12px}
      .rnc-cells{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:34px}
      .rnc-cell{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:28px;padding:0 4px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px}
      .rnc-cell--read{background:#f3f4f6;color:#374151}
      .rnc-cell--unread{color:#9ca3af}
      .rnc-cell--chunk{border:2px solid #0ea5e9;background:#e0f2fe;color:#0c4a6e;font-weight:700}
      .rnc-cell--buf{border:2px solid #0ea5e9;background:#bae6fd;color:#0c4a6e;font-weight:700}
      .rnc-cell--take{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .rnc-cell--copied,.rnc-cell--answer{background:#dcfce7;border-color:#22c55e;color:#166534;font-weight:700}
      .rnc-eof{font-size:11px;color:var(--text-muted);margin-left:4px}
      .rnc-pointer{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .rnc-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
