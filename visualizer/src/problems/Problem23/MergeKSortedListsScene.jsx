// Unique scene for Problem 23: each input list with its consumed values and current head, the
// min-heap in array order, and the output built so far. Reads only the frame it is given.
export default function MergeKSortedListsScene({ step }) {
  const headOf = index => step.heap.find(entry => entry.list === index)
  const poppedList = step.popped?.list

  return <div className="mk-scene">
    <h4>Input lists (sorted)</h4>
    {step.lists.length === 0 && <p className="mk-empty">No lists: the output is empty.</p>}
    {step.lists.map((list, index) => {
      const head = headOf(index)
      return <div key={index} className="mk-row">
        <span className="mk-label">L{index}</span>
        {list.length === 0 && <span className="mk-null">empty</span>}
        {list.map((value, position) => {
          const consumed = position < step.taken[index]
          const inHeap = head !== undefined && head.pos === position
          const popped = step.popped && poppedList === index && step.popped.pos === position
          const pushed = step.pushed && step.pushed.list === index && step.pushed.pos === position
          const cls = ['mk-cell',
            consumed ? 'mk-cell--consumed' : '',
            inHeap ? 'mk-cell--head' : '',
            popped ? 'mk-cell--popped' : '',
            pushed ? 'mk-cell--pushed' : ''].filter(Boolean).join(' ')
          return <span key={position} className={cls}>
            {value}
            {inHeap && <small className="mk-tag">in heap</small>}
          </span>
        })}
      </div>
    })}
    <h4>Min-heap (array order, keyed by value then list)</h4>
    <div className="mk-heap" aria-label="Heap entries">
      {step.heap.length === 0 ? <span className="mk-null">empty</span>
        : step.heap.map((entry, index) => <span key={`${entry.list}-${entry.pos}`}
          className={`mk-heap-item${step.pushed && step.pushed.list === entry.list && step.pushed.pos === entry.pos ? ' mk-heap-item--new' : ''}`}>
          <small>[{index}]</small> {entry.val} <small>L{entry.list}</small>
        </span>)}
    </div>
    <h4>Merged output</h4>
    <div className="mk-merged" aria-label="Merged output">
      <span className="mk-cell mk-cell--dummy">D</span>
      {step.merged.map((value, index) => <span key={index}
        className={`mk-cell mk-cell--out${step.phase === 'append' && index === step.merged.length - 1 ? ' mk-cell--new' : ''}`}>{value}</span>)}
    </div>
    <style>{`
      .mk-scene{display:flex;flex-direction:column;gap:8px}
      .mk-scene h4{margin:6px 0 2px;font-size:12px}
      .mk-row{display:flex;gap:4px;align-items:center;flex-wrap:wrap;min-height:30px}
      .mk-label{min-width:26px;font-size:12px;font-weight:700;color:var(--text-muted)}
      .mk-cell{display:inline-flex;flex-direction:column;align-items:center;min-width:28px;padding:4px 6px;border:1px solid var(--border);border-radius:5px;background:#f3f4f6;color:#111827;font-weight:700;font-size:13px}
      .mk-cell--consumed{opacity:.4}
      .mk-cell--head{border:2px solid #d97706;background:#fef3c7;color:#0f172a;}
      .mk-cell--popped{background:#fca5a5;border-color:#dc2626;color:#0f172a;}
      .mk-cell--pushed{background:#bfdbfe;border-color:#2563eb;color:#0f172a;}
      .mk-cell--dummy{background:#e5e7eb;font-style:italic;font-weight:500;color:#0f172a;}
      .mk-cell--out{background:#dcfce7;border-color:#16a34a;color:#166534}
      .mk-cell--new{border-width:2px}
      .mk-tag{font-size:9px;font-weight:600;color:#b45309}
      .mk-heap,.mk-merged{display:flex;gap:6px;flex-wrap:wrap;min-height:32px;padding:6px;border-radius:4px;background:var(--surface)}
      .mk-heap-item{padding:4px 8px;border:1px solid #93c5fd;border-radius:5px;background:#eff6ff;color:#1e3a8a;font-weight:700}
      .mk-heap-item--new{border:2px solid #2563eb}
      .mk-heap-item small{font-weight:500;color:var(--text-muted)}
      .mk-null,.mk-empty{font-size:12px;font-style:italic;color:var(--text-muted)}
      .mk-empty{margin:0}
    `}</style>
  </div>
}
