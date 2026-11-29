// Unique scene for Problem 83: the sorted list as a row of nodes, the current pointer,
// the node being compared, and the node that was just bypassed.
// It reads only the frame it is given, so seeking backward needs no history.
export default function RemoveDuplicatesSortedListScene({ run, step }) {
  const nodes = step.nodes
  return <div className="rdl-scene">
    <section aria-label="Linked list">
      <h4>Sorted list (node index below each value)</h4>
      {nodes.length === 0
        ? <p className="rdl-empty">∅ empty list</p>
        : <div className="rdl-row">
          {nodes.map((value, index) => {
            const classes = ['rdl-node',
              index === step.current ? 'rdl-node--current' : '',
              step.phase === 'compare' && index === step.next ? 'rdl-node--compare' : ''].filter(Boolean).join(' ')
            return <div key={`${index}-${value}`} className="rdl-column">
              <span className="rdl-pointer">{index === step.current ? 'current' : ''}</span>
              <div className={classes}>{value}</div>
              <span className="rdl-index">{index}</span>
            </div>
          })}
        </div>}
      {step.removed !== null && <p className="rdl-removed">Bypassed node with value <strong>{step.removed}</strong> (no longer in the list)</p>}
    </section>
    <p className="rdl-hint">The highlighted node is the current pointer. An outlined node is the one it is compared with.</p>
    <p className="rdl-message" role="status">{step.message}</p>
    <style>{`
      .rdl-scene{display:flex;flex-direction:column;gap:12px}
      .rdl-scene h4{margin:0 0 6px;font-size:12px}
      .rdl-row{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}
      .rdl-column{display:flex;flex-direction:column;align-items:center;min-width:44px}
      .rdl-pointer{height:16px;font-size:11px;font-weight:700;color:#b45309}
      .rdl-node{min-width:44px;height:44px;padding:0 8px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;border:1px solid var(--border);background:var(--surface2);color:var(--text-main)}
      .rdl-node--current{background:#fde68a;border:3px solid #f59e0b;color:#0f172a;}
      .rdl-node--compare{outline:2px dashed #0891b2;outline-offset:2px}
      .rdl-index{font-size:10px;color:var(--text-muted)}
      .rdl-empty{font-size:13px;color:var(--text-muted)}
      .rdl-removed{font-size:12px;color:#b91c1c;margin:6px 0 0}
      .rdl-hint{font-size:12px;color:var(--text-muted);margin:0}
      .rdl-message{margin:0;padding:8px 10px;border-radius:6px;border:1px solid #0891b2;font-size:12px}
    `}</style>
  </div>
}
