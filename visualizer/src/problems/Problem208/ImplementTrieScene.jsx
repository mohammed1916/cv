// Unique scene for Problem 208: the trie drawn as an indented tree. The path walked by the current operation
// is highlighted, the cursor node is labelled, and word ends are marked in text. It reads only the frame it is given.
function TrieBranch({ id, byId, step, depth }) {
  const node = byId.get(id)
  const onPath = step.path.includes(id)
  const isCursor = id === step.cursor
  const children = node.childIds.map(childId => byId.get(childId))
  return <li className="it-item">
    <div className={`it-node${onPath ? ' it-node--path' : ''}${isCursor ? ' it-node--cursor' : ''}`}>
      <strong>{node.letter ?? 'root'}</strong>
      {node.isEnd && <span className="it-end">word end</span>}
      {isCursor && <span className="it-tag">cursor</span>}
      {step.ch !== null && isCursor && <span className="it-tag it-tag--ch">letter {step.ch}</span>}
    </div>
    {children.length > 0 && <ul className="it-children">
      {node.childIds.map(childId => <TrieBranch key={childId} id={childId} byId={byId} step={step} depth={depth + 1} />)}
    </ul>}
  </li>
}

export default function ImplementTrieScene({ run, step }) {
  const byId = new Map(step.nodes.map(node => [node.id, node]))
  const operations = run.input
  return <div className="it-scene">
    <section aria-label="Operations">
      <h4>Operations ({step.opIndex + 1} of {operations.length})</h4>
      <div className="it-ops">
        {operations.map((op, index) => {
          const done = index < step.outputs.length
          const current = index === step.opIndex && step.phase !== 'done'
          return <span key={index} className={`it-op${current ? ' it-op--current' : ''}${done ? ' it-op--done' : ''}`}>
            {op.kind} {op.word}{done && step.outputs[index] !== null ? `: ${String(step.outputs[index])}` : ''}
          </span>
        })}
      </div>
    </section>
    <section aria-label="Trie structure">
      <h4>Trie (root at the top, one letter per node)</h4>
      <div className="it-tree">
        <ul className="it-children it-children--root">
          <TrieBranch id={step.nodes[0].id} byId={byId} step={step} depth={0} />
        </ul>
      </div>
    </section>
    <section aria-label="Current path">
      <h4>Path walked: {step.path.length === 0 ? 'none' : step.path.map(id => byId.get(id).letter ?? 'root').join(' → ')}</h4>
    </section>
    {step.phase === 'done' && <p className="it-result" role="status">Outputs: [{step.outputs.map(value => value === null ? 'null' : String(value)).join(', ')}]</p>}
    <style>{`
      .it-scene{display:flex;flex-direction:column;gap:12px}
      .it-scene h4{margin:0 0 6px;font-size:12px}
      .it-ops{display:flex;flex-wrap:wrap;gap:6px}
      .it-op{padding:3px 8px;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-size:12px;color:var(--text-muted)}
      .it-op--done{color:var(--text)}
      .it-op--current{background:#fef3c7;border-color:#f59e0b;font-weight:700;color:#92400e}
      .it-tree{overflow-x:auto;padding:8px;border-radius:6px;background:var(--surface);max-height:360px;overflow-y:auto}
      .it-children{list-style:none;margin:0;padding:0 0 0 18px;border-left:1px dashed var(--border)}
      .it-children--root{padding-left:0;border-left:none}
      .it-item{margin:2px 0}
      .it-node{display:inline-flex;align-items:center;gap:6px;padding:2px 8px;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-size:13px}
      .it-node--path{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}
      .it-node--cursor{outline:3px solid #f59e0b;outline-offset:1px}
      .it-end{font-size:10px;padding:1px 5px;border-radius:999px;background:#dcfce7;border:1px solid #16a34a;color:#14532d;font-family:inherit;font-weight:700}
      .it-tag{font-size:10px;padding:1px 5px;border-radius:4px;background:#fef3c7;color:#92400e;font-family:inherit}
      .it-tag--ch{background:#ede9fe;color:#5b21b6}
      .it-result{margin:0;padding:8px;border-radius:6px;background:#dcfce7;color:#14532d;font-weight:700;font-size:13px}
    `}</style>
  </div>
}
