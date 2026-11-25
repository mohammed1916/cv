import TreeTraversalView from '../../components/shared/TreeTraversalView';

// Unique scene for Problem 144: the tree with its visit order, the explicit stack (top first)
// and the output so far. It reads only the frame it is given.
export default function TreePreorderScene({ run, step }) {
  const markers = {}
  step.stack.forEach(node => { markers[node.id] = 'stacked' })
  step.outputIds.forEach(id => { markers[id] = 'done' })
  step.pushed.forEach(id => { markers[id] = 'pushed' })
  if (step.current !== null) markers[step.current] = 'current'

  return <div className="tp-scene">
    <TreeTraversalView root={run.root} markers={markers} label="Binary tree in preorder" />
    <p className="tp-legend">Blue: node being visited. Green: already recorded. Dashed amber: waiting on the stack. Solid amber: just pushed.</p>
    <section aria-label="Stack, top first">
      <h4>Stack (top first)</h4>
      <div className="tp-row">
        {step.stack.length === 0 ? <span className="tp-empty">empty</span>
          : [...step.stack].reverse().map((node, index) => <span key={`${node.id}-${index}`} className="tp-chip">{node.val}</span>)}
      </div>
    </section>
    <section aria-label="Output so far">
      <h4>Output so far</h4>
      <div className="tp-row">
        {step.output.length === 0 ? <span className="tp-empty">nothing recorded yet</span>
          : step.output.map((value, index) => <span key={index} className={`tp-chip tp-chip--out${index === step.output.length - 1 ? ' tp-chip--new' : ''}`}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .tp-scene{display:flex;flex-direction:column;gap:12px}
      .tp-scene h4{margin:0 0 6px;font-size:12px}
      .tp-legend{margin:0;font-size:11px;color:var(--text-muted)}
      .tp-row{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .tp-chip{min-width:28px;padding:4px 6px;text-align:center;border:1px solid var(--border);border-radius:4px;font-weight:700;font-size:12px;background:var(--surface)}
      .tp-chip--out{border-color:#16a34a}
      .tp-chip--new{background:#86efac;color:#14532d}
      .tp-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
