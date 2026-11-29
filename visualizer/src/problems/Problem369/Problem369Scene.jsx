// Unique scene for Problem 369: the linked digits from head to tail, with the scan cursor,
// the carry anchor (last digit that is not 9), digits set to 0, and the sentinel leading digit.
export default function Problem369Scene({ step }) {
  const zeroed = new Set(step.zeroed ?? [])
  return <div className="p369-scene">
    <div className="p369-chain" role="list" aria-label="Linked digits from head to tail">
      <div className="p369-sentinel" aria-label="Sentinel digit" role="listitem">
        <div className={`p369-node${step.sentinelVal === 1 ? ' p369-node--new' : ' p369-node--sentinel'}${step.anchor === -1 ? ' p369-node--anchor' : ''}`}>{step.sentinelVal}</div>
        <span className="p369-tag">sentinel</span>
      </div>
      {step.list.map(entry => {
        const isCursor = step.cursor === entry.id
        const isAnchor = step.anchor === entry.id
        const classes = ['p369-node', isAnchor && 'p369-node--anchor', isCursor && 'p369-node--cursor', zeroed.has(entry.id) && 'p369-node--zero'].filter(Boolean).join(' ')
        return <div key={entry.id} className="p369-link" role="listitem">
          <span className="p369-arrow" aria-hidden="true">→</span>
          <div className="p369-cell">
            <div className={classes}>{entry.val}</div>
            <span className="p369-tag">{isAnchor ? 'anchor' : isCursor ? 'scan' : ''}</span>
          </div>
        </div>
      })}
      <span className="p369-null">null</span>
    </div>
    {step.result && <p className="p369-result">Result digits: {step.result.join('')}</p>}
    <style>{`
      .p369-scene{display:flex;flex-direction:column;gap:12px}
      .p369-chain{display:flex;align-items:flex-end;gap:4px;flex-wrap:wrap;padding:14px 4px 4px}
      .p369-sentinel,.p369-cell{display:flex;flex-direction:column;align-items:center;gap:4px}
      .p369-link{display:flex;align-items:flex-end;gap:4px}
      .p369-arrow{color:var(--text-muted);padding-bottom:12px}
      .p369-node{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;font-weight:700}
      .p369-node--sentinel{border-style:dashed;color:var(--text-muted)}
      .p369-node--new{background:#bbf7d0;border-color:#16a34a;color:#0f172a;}
      .p369-node--anchor{background:#fde68a;border-color:#b45309;color:#0f172a;}
      .p369-node--cursor{outline:2px solid #0ea5e9}
      .p369-node--zero{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .p369-tag{font-size:11px;color:#b45309;min-height:14px}
      .p369-null{font-size:12px;color:var(--text-muted);padding-bottom:12px}
      .p369-result{margin:0;font-weight:700}
    `}</style>
  </div>
}
