// Unique scene for Problem 21: the two sorted input chains with their current heads, and the
// merged chain built from dummy. Reads only the frame it is given.
export default function MergeTwoSortedListsScene({ step }) {
  const merged = step.merged
  const attachedKeys = new Set(step.attached.map(entry => `${entry.from}-${entry.idx}`))
  const processed = (from, idx) => merged.some(entry => entry.from === from && entry.idx === idx)

  const renderList = (name, from, values, head) => <div className="mts-row">
    <div className={`mts-label mts-label--${from}`}>{name}</div>
    <div className="mts-chain">
      {values.length === 0 && <span className="mts-null">null</span>}
      {values.map((value, idx) => {
        const isDone = processed(from, idx)
        const isHead = head === idx
        const comparing = step.phase === 'compare' && isHead
        const attached = attachedKeys.has(`${from}-${idx}`)
        const cls = ['mts-node', `mts-node--${from}`,
          isDone ? 'mts-node--done' : '',
          isHead && !isDone ? 'mts-node--head' : '',
          comparing ? 'mts-node--comparing' : '',
          attached ? 'mts-node--attached' : ''].filter(Boolean).join(' ')
        return <span key={idx} className="mts-cell">
          <span className={cls}>{value}</span>
          {isHead && !isDone && <small className="mts-tag">head</small>}
        </span>
      })}
      {values.length > 0 && head >= values.length && <span className="mts-null">null</span>}
    </div>
  </div>

  const newest = merged.length - 1
  return <div className="mts-scene">
    <h4>Input chains (sorted)</h4>
    {renderList('list1', 'l1', step.list1, step.l1)}
    {renderList('list2', 'l2', step.list2, step.l2)}
    <h4>Merged chain (dummy.next)</h4>
    <div className="mts-chain mts-merged" aria-label="Merged chain">
      <span className="mts-node mts-node--dummy">D</span>
      {merged.map((entry, index) => <span key={`${entry.from}-${entry.idx}-${index}`} className="mts-cell">
        <span className={`mts-node mts-node--${entry.from}${index === newest && step.phase.startsWith('append') ? ' mts-node--new' : ''}`}>{entry.val}</span>
        {index === newest && <small className="mts-tag">tail</small>}
      </span>)}
      {merged.length === 0 && <small className="mts-tag">tail = dummy</small>}
    </div>
    <style>{`
      .mts-scene{display:flex;flex-direction:column;gap:10px}
      .mts-scene h4{margin:4px 0 2px;font-size:12px}
      .mts-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .mts-label{min-width:48px;font-size:12px;font-weight:700}
      .mts-label--l1{color:#e90d33}
      .mts-label--l2{color:#0b7db0}
      .mts-chain{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-height:34px}
      .mts-cell{display:inline-flex;flex-direction:column;align-items:center;gap:2px}
      .mts-node{display:inline-block;min-width:34px;padding:5px 8px;text-align:center;border:1px solid var(--border);border-radius:6px;background:#f3f4f6;color:#111827;font-weight:700}
      .mts-node--l1{border-color:#e90d33}
      .mts-node--l2{border-color:#0b7db0}
      .mts-node--done{opacity:.4}
      .mts-node--head{background:#fde68a;border-width:2px;color:#0f172a;}
      .mts-node--comparing{outline:2px solid #f59e0b}
      .mts-node--attached{background:#dcfce7;color:#0f172a;}
      .mts-node--new{background:#86efac;border-width:2px;color:#0f172a;}
      .mts-node--dummy{background:#e5e7eb;font-style:italic;font-weight:500;color:#0f172a;}
      .mts-tag{font-size:10px;color:#b45309;font-weight:700}
      .mts-null{font-size:12px;font-style:italic;color:var(--text-muted)}
    `}</style>
  </div>
}
