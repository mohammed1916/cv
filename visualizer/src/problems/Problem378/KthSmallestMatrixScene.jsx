// Unique scene for Problem 378: the sorted matrix with the extracted cells, the heap frontier and the k-th answer.
// It reads only the frame it is given, so seeking backward needs no history.
export default function KthSmallestMatrixScene({ run, step }) {
  const { matrix } = run.input
  const frontier = new Map(step.heap.map(item => [`${item.row},${item.col}`, item]))
  const extractedCount = step.extracted.length
  return <div className="kth-scene">
    <section aria-label="Sorted matrix">
      <h4>Matrix (rows and columns sorted) · k = {step.k}</h4>
      <div className="kth-grid" style={{ gridTemplateColumns: `repeat(${step.n}, minmax(0, 1fr))` }}>
        {matrix.map((row, i) => row.map((value, j) => {
          const key = `${i},${j}`
          const onFrontier = frontier.has(key)
          const popped = step.popped && step.popped.row === i && step.popped.col === j
          const pushed = step.pushed && step.pushed.row === i && step.pushed.col === j
          return <div key={key} className={`kth-cell${popped ? ' kth-cell--popped' : ''}${pushed ? ' kth-cell--pushed' : ''}${onFrontier ? ' kth-cell--frontier' : ''}`}>
            <strong>{value}</strong>
            <small>{onFrontier ? 'in heap' : ''}</small>
          </div>
        }))}
      </div>
    </section>
    <section aria-label="Heap">
      <h4>Min-heap array ({step.heap.length} entries)</h4>
      <div className="kth-heap">
        {step.heap.length === 0 ? <span className="kth-empty">empty</span>
          : step.heap.map((item, index) => <span key={`${item.row}-${item.col}`} className={`kth-heap-item${index === 0 ? ' kth-heap-item--top' : ''}`}>
              {item.value}<small>({item.row},{item.col})</small>
            </span>)}
      </div>
    </section>
    <p className="kth-answer">
      {step.phase === 'done' ? `Answer: ${run.result}` : `Extracted ${extractedCount} of ${step.k - 1} values: ${step.extracted.join(', ') || 'none'}`}
    </p>
    <style>{`
      .kth-scene{display:flex;flex-direction:column;gap:12px}
      .kth-scene h4{margin:0 0 6px;font-size:12px}
      .kth-grid{display:grid;gap:6px}
      .kth-cell{padding:8px 4px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface2);font-size:12px}
      .kth-cell small{display:block;font-size:10px;color:var(--text-muted);min-height:12px}
      .kth-cell--frontier{border-color:#0ea5e9}
      .kth-cell--popped{background:#fde68a;border:2px solid #f59e0b;color:#0f172a;}
      .kth-cell--pushed{background:#bbf7d0;border:2px solid #22c55e;color:#0f172a;}
      .kth-heap{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .kth-heap-item{padding:4px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#dbeafe;color:#1e40af;font-weight:700;font-size:12px}
      .kth-heap-item small{font-weight:400;margin-left:4px;font-size:10px}
      .kth-heap-item--top{border:2px solid #0369a1}
      .kth-empty{color:var(--text-muted);font-size:12px}
      .kth-answer{margin:0;font-weight:700;color:#15803d;font-size:13px}
    `}</style>
  </div>
}
