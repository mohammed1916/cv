// Unique scene for Problem 25: the k-node window being walked, the chain from dummy,
// nodes detached while a group is reversed, and the groupPrev / kth / prev / curr pointers.
export default function ReverseKGroupScene({ run, step }) {
  const pointers = { groupPrev: step.groupPrev, kth: step.kth, groupNext: step.groupNext, first: step.first, prev: step.prev, curr: step.curr }
  const labelsFor = id => Object.keys(pointers).filter(name => pointers[name] === id)
  const walk = new Set(step.walk)
  return <div className="rkg-scene">
    <p className="rkg-summary">k = {step.k} · complete groups reversed: {step.groups} · input list length {run.input.list.length}</p>
    <section aria-label="Chain from dummy">
      <h4>Chain from dummy</h4>
      <ol className="rkg-chain">
        {step.chain.map(node => {
          const labels = labelsFor(node.id)
          const cls = [node.id === 'dummy' ? '' : 'rkg-node', labels.length ? 'rkg-node--pointed' : '', walk.has(node.id) ? 'rkg-node--walk' : ''].join(' ')
          return <li key={node.id} className={cls.trim()}>
            <span className="rkg-tags">{labels.map(name => <em key={name}>{name}</em>)}</span>
            <strong>{node.id === 'dummy' ? 'dummy' : node.val}</strong>
          </li>
        })}
        <li className="rkg-null">null</li>
      </ol>
    </section>
    {step.detached.length > 0 && <section aria-label="Detached nodes">
      <h4>Held only by a pointer while reversing</h4>
      <ul className="rkg-chain">
        {step.detached.map(node => <li key={node.id} className="rkg-node rkg-node--detached">
          <span className="rkg-tags">{labelsFor(node.id).map(name => <em key={name}>{name}</em>)}</span>
          <strong>{node.val}</strong>
        </li>)}
      </ul>
    </section>}
    <style>{`
      .rkg-scene{display:flex;flex-direction:column;gap:12px}
      .rkg-scene h4{margin:0 0 6px;font-size:12px}
      .rkg-summary{margin:0;font-size:12px;color:var(--text-muted)}
      .rkg-chain{display:flex;flex-wrap:wrap;align-items:flex-end;gap:6px;list-style:none;margin:0;padding:0}
      .rkg-node{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .rkg-node strong{font-size:14px}
      .rkg-node--walk{background:#e0e7ff;border-color:#6366f1;color:#0f172a;}
      .rkg-node--pointed{border-color:#0ea5e9;box-shadow:inset 0 0 0 1px #0ea5e9}
      .rkg-node--detached{border-style:dashed;border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .rkg-tags{display:flex;gap:2px;min-height:14px;flex-wrap:wrap;justify-content:center}
      .rkg-tags em{font-size:10px;font-style:normal;font-weight:700;color:#1e40af}
      .rkg-null{padding:6px 8px;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
