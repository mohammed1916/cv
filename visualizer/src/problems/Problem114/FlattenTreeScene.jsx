// Unique scene for Problem 114: every node with its live left and right pointers, plus the right chain built so far.
export default function FlattenTreeScene({ run, step }) {
  const present = step.values.map((value, id) => ({ id, value })).filter(node => node.value !== null)
  const name = id => (id === null || id === undefined ? 'null' : `#${id} (${step.values[id]})`)
  return <div className="flt-scene">
    <section aria-label="Node pointers">
      <h4>Node pointers</h4>
      {present.length === 0 ? <span className="flt-empty">empty tree</span> : <div className="flt-grid">
        {present.map(({ id, value }) => {
          const link = step.links[id]
          const classes = ['flt-node',
            step.cur === id ? 'flt-node--cur' : '',
            step.pre === id ? 'flt-node--pre' : '',
            step.settled.includes(id) ? 'flt-node--settled' : '',
            step.changed && step.changed.from === id ? 'flt-node--changed' : '']
          return <div key={id} className={classes.join(' ').trim()}>
            <strong>{value}</strong>
            <span>left: {name(link.left)}</span>
            <span>right: {name(link.right)}</span>
            {step.cur === id && <em>cur</em>}
            {step.pre === id && <em>pre</em>}
          </div>
        })}
      </div>}
    </section>
    <section aria-label="Right chain">
      <h4>Right chain so far</h4>
      <div className="flt-chain">
        {step.chain.length === 0 ? <span className="flt-empty">no nodes</span>
          : step.chain.map((id, index) => <span key={id} className="flt-link">
            {index > 0 && <i aria-hidden="true">→</i>}<b className={step.cur === id ? 'flt-link--cur' : ''}>{step.values[id]}</b>
          </span>)}
      </div>
    </section>
    <style>{`
      .flt-scene{display:flex;flex-direction:column;gap:12px}
      .flt-scene h4{margin:0 0 6px;font-size:12px}
      .flt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px}
      .flt-node{display:flex;flex-direction:column;gap:2px;padding:6px;border:1px solid var(--border);border-radius:6px;font-size:11px;position:relative}
      .flt-node strong{font-size:14px}
      .flt-node--settled{background:#f0fdf4;color:#0f172a;}
      .flt-node--cur{border:2px solid #f97316;background:#ffedd5;color:#0f172a;}
      .flt-node--pre{border:2px dashed #0ea5e9}
      .flt-node--changed{box-shadow:0 0 0 2px #fbbf24}
      .flt-node em{position:absolute;top:2px;right:4px;font-style:normal;font-size:10px;color:#9a3412}
      .flt-chain{display:flex;flex-wrap:wrap;align-items:center;gap:4px;min-height:30px}
      .flt-link b{display:inline-block;padding:3px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d}
      .flt-link--cur{background:#ffedd5!important;border-color:#f97316!important;color:#9a3412!important}
      .flt-link i{margin:0 3px;font-style:normal}
      .flt-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
