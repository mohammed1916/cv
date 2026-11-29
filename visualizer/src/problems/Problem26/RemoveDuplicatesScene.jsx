// Unique scene for Problem 26: the in-place array with the scan index i, the write slot k,
// and the kept zone 0..k-1. Every marker is also written as text.
export default function RemoveDuplicatesScene({ step }) {
  const finished = step.phase === 'done'
  const kept = step.arr.slice(0, step.k)
  return <div className="rd2-scene">
    <section aria-label="Array in place">
      <h4>Array (written in place)</h4>
      <ol className="rd2-row">
        {step.arr.map((value, index) => {
          const markers = []
          if (index === step.i) markers.push('i')
          if (!finished && index === step.k) markers.push('k')
          const cls = ['rd2-cell', index < step.k ? 'rd2-cell--kept' : '', index === step.i ? 'rd2-cell--i' : ''].join(' ')
          return <li key={index} className={cls.trim()}>
            <span className="rd2-index">{index}</span>
            <strong>{value}</strong>
            <span className="rd2-marker">{markers.join(' ')}</span>
          </li>
        })}
      </ol>
    </section>
    <p className="rd2-zone">Kept zone: indices 0 to {step.k - 1} {step.k > 0 ? `holds [${kept.join(', ')}]` : '(empty)'}</p>
    {finished && <p className="rd2-result" role="status">Return k = {step.k}</p>}
    <style>{`
      .rd2-scene{display:flex;flex-direction:column;gap:10px}
      .rd2-scene h4{margin:0 0 6px;font-size:12px}
      .rd2-row{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0}
      .rd2-cell{display:flex;flex-direction:column;align-items:center;min-width:42px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .rd2-cell strong{font-size:14px}
      .rd2-cell--kept{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .rd2-cell--i{outline:2px solid #f59e0b}
      .rd2-index{font-size:10px;color:var(--text-muted)}
      .rd2-marker{font-size:11px;font-weight:700;color:#1e40af;min-height:14px}
      .rd2-zone,.rd2-result{margin:0;font-size:12px}
      .rd2-result{font-weight:700;color:#15803d}
    `}</style>
  </div>
}
