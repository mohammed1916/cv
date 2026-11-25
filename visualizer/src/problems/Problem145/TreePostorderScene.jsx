import TreeTraversalView from '../../components/shared/TreeTraversalView';

// Unique scene for Problem 145: the tree, both stacks and the output. Stack 2 holds the
// root-first collection; unwinding it produces the postorder output. It reads only the frame it gets.
export default function TreePostorderScene({ run, step }) {
  const markers = {}
  step.stack1.forEach(node => { markers[node.id] = 'stacked' })
  step.stack2.forEach(node => { markers[node.id] = 'done' })
  step.pushed.forEach(id => { markers[id] = 'pushed' })
  if (step.current !== null) markers[step.current] = 'current'

  return <div className="tq-scene">
    <TreeTraversalView root={run.root} markers={markers} label="Binary tree in postorder" />
    <p className="tq-legend">Blue: node being handled. Green: on stack 2. Dashed amber: waiting on stack 1. Solid amber: just pushed.</p>
    <div className="tq-stacks">
      <section aria-label="Stack 1, top first">
        <h4>Stack 1 (to visit, top first)</h4>
        <div className="tq-row">{step.stack1.length === 0 ? <span className="tq-empty">empty</span>
          : [...step.stack1].reverse().map((node, index) => <span key={`${node.id}-${index}`} className="tq-chip">{node.val}</span>)}</div>
      </section>
      <section aria-label="Stack 2, top first">
        <h4>Stack 2 (collected, top first)</h4>
        <div className="tq-row">{step.stack2.length === 0 ? <span className="tq-empty">empty</span>
          : [...step.stack2].reverse().map((node, index) => <span key={`${node.id}-${index}`} className="tq-chip">{node.val}</span>)}</div>
      </section>
    </div>
    <section aria-label="Output so far">
      <h4>Postorder output so far</h4>
      <div className="tq-row">{step.output.length === 0 ? <span className="tq-empty">nothing popped yet</span>
        : step.output.map((value, index) => <span key={index} className={`tq-chip tq-chip--out${index === step.output.length - 1 ? ' tq-chip--new' : ''}`}>{value}</span>)}</div>
    </section>
    <style>{`
      .tq-scene{display:flex;flex-direction:column;gap:12px}
      .tq-scene h4{margin:0 0 6px;font-size:12px}
      .tq-legend{margin:0;font-size:11px;color:var(--text-muted)}
      .tq-stacks{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .tq-row{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .tq-chip{min-width:28px;padding:4px 6px;text-align:center;border:1px solid var(--border);border-radius:4px;font-weight:700;font-size:12px;background:var(--surface)}
      .tq-chip--out{border-color:#16a34a}
      .tq-chip--new{background:#86efac;color:#14532d}
      .tq-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
