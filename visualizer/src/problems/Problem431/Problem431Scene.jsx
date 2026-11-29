// Unique scene for Problem 431: the N-ary tree beside the binary tree being built.
// Each binary node shows its left link (first child) and right link (next sibling).
// It reads only the frame it is given, so seeking backward needs no history.
function NaryTree({ node, step, depth = 0 }) {
  if (!node) return null
  const current = step.current === node.val
  const onPath = step.path.includes(node.val)
  return <li>
    <span className={`en-node${current ? ' en-node--current' : onPath ? ' en-node--path' : ''}${step.binaryNodes.includes(node.val) ? ' en-node--built' : ''}`}>{node.val}</span>
    {node.children.length > 0 && <ul>{node.children.map(child => <NaryTree key={child.val} node={child} step={step} depth={depth + 1} />)}</ul>}
  </li>
}

export default function EncodeScene({ run, step }) {
  const root = run.input?.root ?? null
  // A node's own left and right links are the ones it starts (from === its value).
  const linkOf = val => ({
    left: step.binaryLinks.find(link => link.from === val && link.side === 'left'),
    right: step.binaryLinks.find(link => link.from === val && link.side === 'right'),
  })
  const latest = step.binaryLinks.at(-1)
  return <div className="en-scene">
    <section aria-label="N-ary tree">
      <h4>N-ary tree (input)</h4>
      {root ? <ul className="en-tree"><NaryTree node={root} step={step} /></ul> : <span className="en-empty">empty tree</span>}
    </section>
    <section aria-label="Binary tree being built">
      <h4>Binary tree built so far</h4>
      {step.binaryNodes.length === 0 ? <span className="en-empty">no binary nodes yet</span>
        : <ul className="en-binary">
          {step.binaryNodes.map(val => {
            const { left, right } = linkOf(val)
            const isLatest = latest && (latest.from === val || latest.to === val)
            return <li key={val} className={isLatest ? 'en-bin en-bin--latest' : 'en-bin'}>
              <strong>{val}</strong>
              <span>left: {left ? left.to : '—'}</span>
              <span>right (next sibling): {right ? right.to : '—'}</span>
            </li>
          })}
        </ul>}
      <p className="en-legend">Left = first child. Right = next sibling, so the sibling order survives decoding.</p>
    </section>
    <style>{`
      .en-scene{display:flex;flex-direction:column;gap:12px}
      .en-scene h4{margin:0 0 6px;font-size:12px}
      .en-tree,.en-tree ul{list-style:none;margin:0;padding-left:18px;font-size:13px}
      .en-tree{padding-left:4px}
      .en-node{display:inline-block;min-width:28px;padding:2px 8px;border:1px solid var(--border);border-radius:14px;text-align:center;font-weight:700}
      .en-node--built{border-color:#0ea5e9}
      .en-node--path{background:#e0f2fe;color:#0f172a;}
      .en-node--current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .en-binary{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .en-bin{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .en-bin strong{min-width:28px;color:#0c4a6e}
      .en-bin--latest{border:2px solid #22c55e;background:#f0fdf4;color:#0f172a;}
      .en-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .en-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
