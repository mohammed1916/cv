import { Fragment } from 'react'

// Unique scene for Problem 203: the live chain with prev/curr pointers, plus a detached row
// for unlinked nodes. It reads only the frame it is given.
export default function RemoveLinkedListScene({ run, step }) {
  const byId = new Map(step.nodes.map(node => [node.id, node]))
  const detached = step.nodes.filter(node => node.state === 'removed')
  const pointerLabel = id => [id === step.prevId ? 'prev' : null, id === step.currId ? 'curr' : null].filter(Boolean).join(' · ')

  return <div className="ll-scene">
    <section aria-label="Linked chain">
      <h4>Chain after the dummy node (val = {step.val})</h4>
      <div className="ll-chain">
        {step.chain.map((id, index) => {
          const node = id === -1 ? null : byId.get(id)
          const cls = id === -1 ? 'll-node ll-node--dummy'
            : `ll-node ll-node--${node.state}`
          return <Fragment key={id}>
            {index > 0 && <span className="ll-arrow" aria-hidden="true">→</span>}
            <div className={cls}>
              <span className="ll-ptr">{pointerLabel(id) || ' '}</span>
              <strong>{id === -1 ? 'dummy' : node.val}</strong>
              <small>{id === -1 ? 'start' : node.state}</small>
            </div>
          </Fragment>
        })}
        <span className="ll-arrow" aria-hidden="true">→</span>
        <span className="ll-null">null</span>
      </div>
    </section>
    <section aria-label="Detached nodes">
      <h4>Unlinked ({detached.length})</h4>
      <div className="ll-detached">
        {detached.length === 0 ? <span className="ll-empty">none yet</span>
          : detached.map(node => <span key={node.id} className="ll-node ll-node--removed"><strong>{node.val}</strong><small>removed</small></span>)}
      </div>
    </section>
    {step.phase === 'done' && <p className="ll-result" role="status">Result values: [{run.result.join(', ')}]</p>}
    <style>{`
      .ll-scene{display:flex;flex-direction:column;gap:12px}
      .ll-scene h4{margin:0 0 6px;font-size:12px}
      .ll-chain,.ll-detached{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:52px;padding:8px;border-radius:6px;background:var(--surface)}
      .ll-node{display:flex;flex-direction:column;align-items:center;min-width:54px;padding:4px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .ll-node strong{font-size:15px}
      .ll-node small{font-size:10px;color:var(--text-muted)}
      .ll-ptr{min-height:14px;font-size:10px;font-weight:700;color:#7c3aed}
      .ll-node--dummy{border-style:dashed}
      .ll-node--pending{background:#f3f4f6;color:#111827}
      .ll-node--kept{background:#dcfce7;border-color:#16a34a;color:#14532d}
      .ll-node--removed{background:#fee2e2;border-color:#dc2626;color:#7f1d1d;text-decoration:line-through;opacity:.75}
      .ll-arrow{color:var(--text-muted)}
      .ll-null,.ll-empty{font-size:12px;color:var(--text-muted)}
      .ll-result{margin:0;padding:8px;border-radius:6px;background:#dcfce7;color:#14532d;font-weight:700;font-size:13px}
    `}</style>
  </div>
}
