// Unique scene for Problem 24: the chain from dummy, nodes held only by a pointer mid-swap,
// and the prev / first / second pointers labelled in text as well as colour.
export default function SwapNodesInPairsScene({ step }) {
  const pointers = { prev: step.prev, first: step.first, second: step.second }
  const labelsFor = id => Object.keys(pointers).filter(name => pointers[name] === id)
  return <div className="snp-scene">
    <section aria-label="Chain from dummy">
      <h4>Chain from dummy (pairs swapped: {step.pairs})</h4>
      <ol className="snp-chain">
        {step.chain.map(node => {
          const labels = labelsFor(node.id)
          return <li key={node.id} className={`snp-node${labels.length ? ' snp-node--pointed' : ''}`}>
            <span className="snp-tags">{labels.map(name => <em key={name}>{name}</em>)}</span>
            <strong>{node.id === 'dummy' ? 'dummy' : node.val}</strong>
          </li>
        })}
        <li className="snp-null">null</li>
      </ol>
    </section>
    {step.detached.length > 0 && <section aria-label="Detached nodes">
      <h4>Held only by a pointer (detached while relinking)</h4>
      <ul className="snp-chain">
        {step.detached.map(node => <li key={node.id} className="snp-node snp-node--detached">
          <span className="snp-tags">{labelsFor(node.id).map(name => <em key={name}>{name}</em>)}</span>
          <strong>{node.val}</strong>
        </li>)}
      </ul>
    </section>}
    <style>{`
      .snp-scene{display:flex;flex-direction:column;gap:12px}
      .snp-scene h4{margin:0 0 6px;font-size:12px}
      .snp-chain{display:flex;flex-wrap:wrap;align-items:flex-end;gap:6px;list-style:none;margin:0;padding:0}
      .snp-node{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .snp-node strong{font-size:14px}
      .snp-node--pointed{border-color:#0ea5e9;background:#dbeafe;color:#0f172a;}
      .snp-node--detached{border-style:dashed;border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .snp-tags{display:flex;gap:2px;min-height:14px}
      .snp-tags em{font-size:10px;font-style:normal;font-weight:700;color:#1e40af}
      .snp-null{padding:6px 8px;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
