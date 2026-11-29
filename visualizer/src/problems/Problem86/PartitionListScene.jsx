// Unique scene for Problem 86: the original order, the two growing chains and the joined result.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PartitionListScene({ run, step }) {
  const chainRow = (nodes, emptyLabel, tone) => nodes.length === 0
    ? <span className="p86-empty">{emptyLabel}</span>
    : nodes.map((node, index) => <span key={`${tone}-${node.id}`} className={`p86-node p86-node--${tone}${node.id === step.currId ? ' p86-node--current' : ''}`}>
        {node.val}{index < nodes.length - 1 ? <i aria-hidden="true"> → </i> : null}
      </span>)

  return <div className="p86-scene">
    <section aria-label="Original order">
      <h4>Original order (x = {run.input.x})</h4>
      <div className="p86-row">
        {step.original.length === 0 ? <span className="p86-empty">empty list</span>
          : step.original.map(node => <span key={node.id} className={`p86-node p86-node--${node.side}${node.id === step.currId ? ' p86-node--current' : ''}`}>
              {node.val}<small>{node.side === 'pending' ? 'waiting' : node.side === 'less' ? 'less' : '≥ x'}</small>
            </span>)}
      </div>
    </section>
    <section aria-label="Less than x chain">
      <h4 className="p86-less-title">Less than {run.input.x}</h4>
      <div className="p86-row">{chainRow(step.less, '(none yet)', 'less')} {step.less.length > 0 && <span className="p86-tail">→ ∅</span>}</div>
    </section>
    <section aria-label="At least x chain">
      <h4 className="p86-ge-title">Greater or equal to {run.input.x}</h4>
      <div className="p86-row">{chainRow(step.ge, '(none yet)', 'ge')} {step.ge.length > 0 && <span className="p86-tail">→ ∅</span>}</div>
    </section>
    {step.merged && <section aria-label="Joined result">
      <h4 className="p86-join-title">Result (less → ≥ x)</h4>
      <div className="p86-row">{chainRow(step.merged, 'empty', 'join')} <span className="p86-tail">→ ∅</span></div>
    </section>}
    <style>{`
      .p86-scene{display:flex;flex-direction:column;gap:14px;padding:4px}
      .p86-scene h4{margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted)}
      .p86-less-title{color:#1d855f!important}
      .p86-ge-title{color:#b91c1c!important}
      .p86-join-title{color:#1d4ed8!important}
      .p86-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:44px}
      .p86-node{min-width:40px;padding:6px 8px;border-radius:8px;border:2px solid var(--border);display:inline-flex;flex-direction:column;align-items:center;font-weight:700;font-size:15px;background:var(--surface2);color:var(--text)}
      .p86-node small{font-size:10px;font-weight:600;color:var(--text-muted)}
      .p86-node i{font-style:normal;color:var(--text-muted);margin-left:6px}
      .p86-node--less{background:#d1fae5;border-color:#065f46;color:#064e3b}
      .p86-node--ge{background:#fee2e2;border-color:#7f1d1d;color:#7f1d1d}
      .p86-node--join{background:#dbeafe;border-color:#1d4ed8;color:#1e3a8a}
      .p86-node--pending{opacity:.75}
      .p86-node--current{background:#fde047!important;border:3px solid #f59e0b!important;box-shadow:0 0 12px rgba(253,224,71,.6);color:#0f172a;}
      .p86-tail{color:var(--text-muted);font-size:13px}
      .p86-empty{color:var(--text-muted);font-size:12px;font-style:italic}
    `}</style>
  </div>
}
