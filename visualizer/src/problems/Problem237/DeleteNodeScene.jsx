// Unique visual for Problem 237: the chain of nodes, with the target node, the successor whose value is copied,
// and the skipped link. Each stage is also written out as text.
export default function DeleteNodeScene({ step }) {
  const values = step.values
  const target = step.target
  const source = step.source
  const deleted = step.phase === 'done' || step.unlinked
  const stageText = {
    start: 'Stage 1 of 3: the node to delete is given; it has a next node.',
    copy: 'Stage 2 of 3: the next value is copied into the target node.',
    unlink: 'Stage 3 of 3: the target now points past the old next node.',
    done: 'Finished: the chain no longer contains the deleted value.',
  }[step.phase]

  return (
    <div className="del-node-scene">
      <section aria-label="Linked list chain">
        <h4>Chain (only the target node is given)</h4>
        <div className="del-node-row">
          {values.map((value, index) => {
            const classes = ['del-node-cell']
            if (index === target) classes.push('is-target')
            if (source !== null && index === source) classes.push('is-source')
            return (
              <div key={index} className={classes.join(' ')}>
                <span className="del-node-value">{value}</span>
                <em>{index === target ? (step.phase === 'start' ? 'delete' : 'now holds ' + value) : index === source ? 'next (still linked)' : ''}</em>
              </div>
            )
          })}
          <span className="del-node-null">null</span>
        </div>
        {step.phase === 'copy' && (
          <p className="del-node-note">The target node's value is replaced by the next node's value, which is {values[source]}. The original next node still sits after the target.</p>
        )}
        {deleted && step.phase !== 'start' && (
          <p className="del-node-note">The old next node is no longer reachable from the target. The chain above is the result.</p>
        )}
      </section>

      <p className="del-node-stage">{stageText}</p>

      <style>{`
        .del-node-scene{display:flex;flex-direction:column;gap:10px}
        .del-node-scene h4{margin:0 0 6px;font-size:12px}
        .del-node-row{display:flex;gap:4px;flex-wrap:wrap;align-items:flex-start;min-height:56px}
        .del-node-cell{display:flex;flex-direction:column;align-items:center;min-width:52px}
        .del-node-value{display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:40px;padding:0 6px;border:2px solid var(--border);border-radius:6px;font-weight:700;background:var(--surface);box-sizing:border-box}
        .del-node-cell em{font-size:10px;font-style:normal;color:var(--text-muted);min-height:24px;text-align:center;max-width:90px}
        .del-node-cell.is-target .del-node-value{border-color:#dc2626;background:#fee2e2;color:#0f172a;}
        .del-node-cell.is-target em{color:#b91c1c;font-weight:600}
        .del-node-cell.is-source .del-node-value{border-color:#ca8a04;background:#fef9c3;color:#0f172a;}
        .del-node-null{align-self:center;font-size:11px;color:var(--text-muted)}
        .del-node-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
        .del-node-stage{margin:0;padding:8px;border-radius:6px;background:var(--surface);border:1px solid var(--border);font-size:12px}
      `}</style>
    </div>
  )
}
