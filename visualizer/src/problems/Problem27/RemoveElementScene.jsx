// Unique scene for Problem 27: the in-place array with val marked, the scan index i,
// the write slot k, and the kept zone. Each marker is also written as text.
export default function RemoveElementScene({ step }) {
  const finished = step.phase === 'done'
  return <div className="re-scene">
    <p className="re-val">Remove value: <strong>{step.val}</strong></p>
    <section aria-label="Array in place">
      <h4>Array (written in place)</h4>
      <ol className="re-row">
        {step.arr.map((value, index) => {
          const markers = []
          if (index === step.i) markers.push('i')
          if (!finished && index === step.k) markers.push('k')
          const cls = ['re-cell', index < step.k ? 're-cell--kept' : '', index === step.i ? 're-cell--i' : '',
            index === step.i && value === step.val ? 're-cell--match' : ''].join(' ')
          return <li key={index} className={cls.trim()}>
            <span className="re-index">{index}</span>
            <strong>{value}</strong>
            <span className="re-marker">{markers.join(' ')}</span>
          </li>
        })}
      </ol>
    </section>
    <p className="re-zone">Kept zone: indices 0 to {step.k - 1} {step.k > 0 ? `holds [${step.arr.slice(0, step.k).join(', ')}]` : '(empty)'}</p>
    {finished && <p className="re-result" role="status">Return k = {step.k}</p>}
    <style>{`
      .re-scene{display:flex;flex-direction:column;gap:10px}
      .re-scene h4{margin:0 0 6px;font-size:12px}
      .re-val,.re-zone{margin:0;font-size:12px}
      .re-row{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0}
      .re-cell{display:flex;flex-direction:column;align-items:center;min-width:42px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .re-cell strong{font-size:14px}
      .re-cell--kept{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .re-cell--match{background:#fee2e2;border-color:#ef4444;color:#0f172a;}
      .re-cell--i{outline:2px solid #f59e0b}
      .re-index{font-size:10px;color:var(--text-muted)}
      .re-marker{font-size:11px;font-weight:700;color:#1e40af;min-height:14px}
      .re-result{margin:0;font-size:12px;font-weight:700;color:#15803d}
    `}</style>
  </div>
}
