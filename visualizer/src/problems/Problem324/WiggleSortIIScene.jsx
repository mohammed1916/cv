// Unique scene for Problem 324: the sorted values split into a low half and a high half, the output
// row being filled with a pointer on the current index, and the remaining half values.
export default function WiggleSortIIScene({ run, step }) {
  const original = run.input.nums
  return <div className="wsi-scene">
    <section aria-label="Original and sorted">
      <div className="wsi-row"><span className="wsi-label">input</span>{original.map((value, index) => <b key={`i-${index}`} className="wsi-cell">{value}</b>)}</div>
      <div className="wsi-row"><span className="wsi-label">sorted</span>{step.ordered.map((value, index) => <b key={`s-${index}`} className="wsi-cell wsi-cell--sorted">{value}</b>)}</div>
    </section>
    <section aria-label="Halves">
      <div className="wsi-row"><span className="wsi-label">small half</span>{step.small.length ? step.small.map((value, index) => <b key={`sm-${index}`} className="wsi-cell wsi-cell--low">{value}</b>) : <span className="wsi-empty">used up</span>}</div>
      <div className="wsi-row"><span className="wsi-label">large half</span>{step.large.length ? step.large.map((value, index) => <b key={`lg-${index}`} className="wsi-cell wsi-cell--high">{value}</b>) : <span className="wsi-empty">used up</span>}</div>
    </section>
    <section aria-label="Wiggle output">
      <div className="wsi-row"><span className="wsi-label">output</span>
        {step.result.map((value, index) => <span key={`o-${index}`} className="wsi-out">
          <b className={`wsi-cell${index === step.index ? ' wsi-cell--write' : ''}${value === null ? ' wsi-cell--empty' : ''}`}>{value === null ? '·' : value}</b>
          <small>{index === step.index ? step.slot : index % 2 === 0 ? 'low' : 'high'}</small>
        </span>)}
      </div>
    </section>
    <style>{`
      .wsi-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .wsi-row{display:flex;gap:6px;align-items:flex-end;flex-wrap:wrap}
      .wsi-label{min-width:76px;color:var(--text-muted);font-weight:600}
      .wsi-cell{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 6px;border-radius:4px;background:#e2e8f0;color:#0f172a;font:700 13px monospace}
      .wsi-cell--sorted{background:rgba(148,163,184,.25)}
      .wsi-cell--low{background:#bae6fd;color:#0c4a6e}
      .wsi-cell--high{background:#fecdd3;color:#881337}
      .wsi-cell--write{outline:3px solid #f59e0b}
      .wsi-cell--empty{background:transparent;color:var(--text-muted);border:1px dashed var(--border)}
      .wsi-out{display:inline-flex;flex-direction:column;align-items:center;gap:2px}
      .wsi-out small{font-size:10px;color:var(--text-muted)}
      .wsi-empty{color:var(--text-muted);font-style:italic}
    `}</style>
  </div>
}
