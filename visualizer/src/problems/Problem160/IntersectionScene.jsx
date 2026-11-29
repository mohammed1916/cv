// Unique scene for Problem 160: both lists as node chains, the two pointers, and the shared tail.
// It reads only the frame and run it is given, so seeking backward needs no history.
function ListRow({ title, nodes, pointer, pointerName, headName }) {
  return <section aria-label={title}>
    <h4>{title}</h4>
    <div className="ix-row">
      {nodes.length === 0 ? <span className="ix-empty">empty list</span> : nodes.map(node => {
        const here = pointer === node.label
        return <span key={node.label} className={`ix-node${node.shared ? ' ix-node--shared' : ''}${here ? ' ix-node--here' : ''}`}>
          <b>{node.value}</b>
          <small>{node.label}</small>
          {here && <em className="ix-tag">{pointerName}</em>}
        </span>
      })}
      <span className={`ix-null${pointer === 'null' ? ' ix-null--here' : ''}`}>
        null{pointer === 'null' && <em className="ix-tag">{pointerName}</em>}
      </span>
    </div>
    <p className="ix-note">{headName} is {nodes[0]?.label ?? 'null'}.</p>
  </section>
}

export default function IntersectionScene({ run, step }) {
  const sharedCount = run.lists.a.filter(node => node.shared).length
  const sharesTail = sharedCount > 0
  return <div className="ix-scene">
    <ListRow title="List A" nodes={run.lists.a} pointer={step.pa} pointerName="pa" headName="Head A" />
    <ListRow title="List B" nodes={run.lists.b} pointer={step.pb} pointerName="pb" headName="Head B" />
    <section aria-label="Pointer status">
      <h4>Status</h4>
      <p className="ix-note">
        pa has walked {step.stepsA} node{step.stepsA === 1 ? '' : 's'}; pb has walked {step.stepsB}.
        {step.same ? ' Both pointers reference the same node object.' : ' The pointers reference different node objects.'}
      </p>
      <p className="ix-note">{sharesTail ? `Nodes marked "shared" are one chain of ${sharedCount} nodes reached by both lists.` : 'The lists share no nodes, so both pointers will reach null together.'}</p>
    </section>
    <style>{`
      .ix-scene{display:flex;flex-direction:column;gap:14px}
      .ix-scene h4{margin:0 0 6px;font-size:12px}
      .ix-row{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end;min-height:56px}
      .ix-node{position:relative;display:inline-flex;flex-direction:column;align-items:center;min-width:44px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .ix-node b{font-size:14px}
      .ix-node small{font-size:10px;color:var(--text-muted)}
      .ix-node--shared{border:2px solid #14b8a6;background:#ccfbf1;color:#0f172a;}
      .ix-node--here{outline:2px solid #f59e0b;outline-offset:1px}
      .ix-null{padding:4px 6px;border:1px dashed var(--border);border-radius:6px;font-family:monospace;font-size:12px;color:var(--text-muted)}
      .ix-null--here{border-color:#f59e0b;color:#92400e;font-weight:700}
      .ix-tag{position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-style:normal;font-size:11px;font-weight:700;color:#92400e;white-space:nowrap}
      .ix-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .ix-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
