// Unique scene for Problem 285: the tree by level, with the current node and the candidate successor.
// It reads only the frame it is given, so seeking backward needs no history.
export default function InorderSuccessorScene({ run, step }) {
  const levels = []
  for (let start = 0, size = 1; start < step.tree.length; start += size, size *= 2) {
    levels.push(step.tree.slice(start, start + size).map((value, offset) => ({ index: start + offset, value })))
  }
  return <div className="bst-scene">
    <p className="bst-summary">Target <strong>{run.input.target}</strong> · candidate successor <strong>{step.successor ?? 'none'}</strong></p>
    <div className="bst-levels" role="img" aria-label="Binary search tree by level">
      {levels.map((row, depth) => <div key={depth} className="bst-level">
        {row.map(({ index, value }) => {
          const current = step.current === index
          const candidate = step.successorIndex === index
          const className = ['bst-node', value === null ? 'bst-node--empty' : '', current ? 'bst-node--current' : '', candidate ? 'bst-node--candidate' : ''].filter(Boolean).join(' ')
          return <span key={index} className={className}>
            {value ?? '·'}
            {current && <small>now</small>}
            {candidate && <small>best</small>}
          </span>
        })}
      </div>)}
    </div>
    <p className="bst-status" role="status">{step.message}</p>
    <style>{`
      .bst-scene{display:flex;flex-direction:column;gap:10px}
      .bst-summary{margin:0;font-size:13px}
      .bst-levels{display:flex;flex-direction:column;gap:8px;align-items:center;overflow-x:auto}
      .bst-level{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
      .bst-node{min-width:38px;padding:6px 8px;border:1px solid var(--border);border-radius:999px;text-align:center;font-weight:700;background:var(--surface);position:relative}
      .bst-node small{display:block;font-size:9px;font-weight:600;color:var(--text-muted)}
      .bst-node--empty{border-style:dashed;color:var(--text-muted);font-weight:400;opacity:.6}
      .bst-node--current{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}
      .bst-node--candidate{background:#dcfce7;border:2px solid #16a34a;color:#14532d}
      .bst-status{margin:0;font-size:13px}
    `}</style>
  </div>
}
