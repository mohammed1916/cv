// Unique scene for Problem 156: every node with its current left and right pointers, and
// labelled markers for cur, prev, the saved right child and the saved next node.
// It reads only the step it is given.
export default function BinaryTreeUpsideDownScene({ run, step }) {
  const markers = id => [
    step.cur === id ? 'cur' : null,
    step.prev === id ? 'prev' : null,
    step.prevRight === id ? 'saved right' : null,
    step.nxt === id ? 'next' : null,
  ].filter(Boolean)
  const label = id => {
    const node = step.links.find(n => n.id === id)
    return node ? node.val : 'null'
  }
  const done = step.phase === 'done'
  return <div className="ud-scene">
    <p className="ud-note">{done ? 'Final pointers. Each node now points to its former parent on the right.' : 'Pointers update one step at a time. cur is the node being turned.'}</p>
    <ul className="ud-nodes" aria-label="Tree nodes">
      {step.links.map(node => {
        const tags = markers(node.id)
        const cls = ['ud-node', tags.includes('cur') ? 'ud-node--cur' : '', tags.includes('prev') ? 'ud-node--prev' : '', tags.includes('saved right') ? 'ud-node--saved' : ''].filter(Boolean).join(' ')
        return <li key={node.id} className={cls}>
          <strong>{node.val}</strong>
          <span>left: {label(node.left)}</span>
          <span>right: {label(node.right)}</span>
          <div className="ud-tags">{tags.map(tag => <em key={tag}>{tag}</em>)}</div>
        </li>
      })}
    </ul>
    {done && <div className="ud-result">Result root: {step.prev === null ? 'none' : label(step.prev)}</div>}
    <style>{`
      .ud-scene{display:flex;flex-direction:column;gap:10px}
      .ud-note{margin:0;font-size:12px;color:var(--text-muted)}
      .ud-nodes{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}
      .ud-node{display:flex;flex-direction:column;gap:2px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-size:12px}
      .ud-node strong{font-size:16px}
      .ud-node--cur{border:2px solid #2563eb;background:#dbeafe;color:#0f172a;}
      .ud-node--prev{border:2px solid #16a34a;background:#dcfce7;color:#0f172a;}
      .ud-node--saved{border:2px dashed #d97706;background:#fef3c7;color:#0f172a;}
      .ud-tags{display:flex;gap:4px;flex-wrap:wrap;min-height:16px}
      .ud-tags em{font-style:normal;font-size:10px;padding:0 4px;border-radius:3px;background:var(--text);color:var(--surface)}
      .ud-result{padding:10px;border-radius:6px;border:2px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:600;text-align:center}
    `}</style>
  </div>
}
