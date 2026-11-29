// Unique scene for Problem 684: the edge list, the current edge, and each node's union-find parent and rank.
// It reads only the frame it is given, so seeking backward needs no history.
export default function RedundantConnectionScene({ run, step }) {
  const nodes = Array.from({ length: run.input.length }, (_, i) => i + 1)
  const current = step.edge
  const isCurrent = (index) => step.index === index
  return <div className="rc-scene">
    <section aria-label="Edges in input order">
      <h4>Edges in input order</h4>
      <div className="rc-edges">
        {run.input.map(([u, v], index) => <span key={`${u}-${v}-${index}`}
          className={`rc-edge${isCurrent(index) ? (step.phase === 'done' ? ' rc-edge--cycle' : ' rc-edge--current') : ''}`}>
          {index + 1}. [{u}, {v}]
        </span>)}
      </div>
    </section>
    <section aria-label="Roots of the current edge">
      <h4>Current edge</h4>
      <p className="rc-text">{current ? `[${current[0]}, ${current[1]}]` : 'none yet'}{step.roots ? ` · roots ${step.roots[0]} and ${step.roots[1]}` : ''}</p>
    </section>
    <section aria-label="Union-find nodes">
      <h4>Union-find state (parent and rank)</h4>
      <div className="rc-grid">
        {nodes.map(n => {
          const root = step.parent[n] === n
          const touched = current && (current[0] === n || current[1] === n)
          return <div key={n} className={`rc-node${touched ? ' rc-node--touched' : ''}${root ? ' rc-node--root' : ''}`}>
            <span>Node {n}{root ? ' (root)' : ''}</span>
            <strong>parent {step.parent[n]}</strong>
            <b>rank {step.rank[n]}</b>
          </div>
        })}
      </div>
    </section>
    {step.redundant && <p className="rc-result" role="status">Redundant edge: [{step.redundant[0]}, {step.redundant[1]}]</p>}
    <style>{`
      .rc-scene{display:flex;flex-direction:column;gap:12px}
      .rc-scene h4{margin:0 0 6px;font-size:12px}
      .rc-edges{display:flex;gap:6px;flex-wrap:wrap}
      .rc-edge{border:1px solid var(--border);border-radius:8px;padding:6px 8px;font-family:monospace;font-size:12px}
      .rc-edge--current{border:2px solid #0ea5e9;background:var(--tint-sky-bg);color:var(--tint-sky-ink);font-weight:700}
      .rc-edge--cycle{border:2px solid #dc2626;background:var(--tint-red-alert-bg);color:var(--tint-red-alert-ink);font-weight:700}
      .rc-text{margin:0;font-family:monospace;font-size:13px}
      .rc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:6px}
      .rc-node{border:1px solid var(--border);border-radius:8px;padding:8px;display:grid;gap:2px;font-size:12px;background:var(--surface)}
      .rc-node span{color:var(--text-muted);font-size:11px}
      .rc-node--root{border-color:#16a34a}
      .rc-node--touched{border:2px solid #0ea5e9;background:var(--tint-sky-pale-bg);color:var(--tint-sky-pale-ink);}
      .rc-node b{color:#0b7db0;font-size:12px}
      .rc-result{margin:0;padding:10px;border-radius:8px;background:var(--tint-red-alert-bg);color:var(--tint-red-alert-ink);font-weight:700;border:1px solid #fecaca}
      .rc-scene{min-width:0;max-width:100%}
      .rc-edge{max-width:100%;overflow-wrap:anywhere}
      .rc-text,.rc-result{overflow-wrap:anywhere}
      .rc-node{min-width:0;overflow-wrap:anywhere}
      @media (max-width:420px){
        .rc-scene{gap:10px}
        .rc-grid{grid-template-columns:repeat(auto-fit,minmax(min(110px,100%),1fr));gap:4px}
        .rc-node{padding:6px}
        .rc-edges{gap:4px}
        .rc-edge{padding:4px 6px;font-size:11px}
      }
    `}</style>
  </div>
}
