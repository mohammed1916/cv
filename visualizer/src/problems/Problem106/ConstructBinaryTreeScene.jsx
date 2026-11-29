// Unique scene for Problem 106: both traversal arrays with the active slices, and the tree built so far.
function Branch({ node, label, current }) {
  if (!node) return null
  return <li>
    <span className={`cbt-node${node.value === current ? ' cbt-node--current' : ''}`}><em>{label}</em> {node.value}</span>
    {(node.left || node.right) && <ul>
      <Branch node={node.left} label="left" current={current} />
      <Branch node={node.right} label="right" current={current} />
    </ul>}
  </li>
}

function Sequence({ title, values, from, to, marked, markedLabel }) {
  return <section aria-label={title}>
    <h4>{title}</h4>
    <div className="cbt-seq">
      {values.map((value, index) => {
        const inside = index >= from && index < to
        const classes = ['cbt-cell', inside ? 'cbt-cell--slice' : 'cbt-cell--outside', index === marked ? 'cbt-cell--mark' : '']
        return <span key={index} className={classes.join(' ')} title={index === marked ? markedLabel : undefined}>
          {value}{index === marked && <small>{markedLabel}</small>}
        </span>
      })}
    </div>
  </section>
}

export default function ConstructBinaryTreeScene({ run, step }) {
  const { inorder, postorder } = run.input
  const { iLo, iHi, pLo, pHi } = step.range
  const mid = step.mid ?? -1
  const postRoot = step.rootVal !== undefined ? pHi - 1 : -1
  return <div className="cbt-scene">
    <Sequence title="Inorder" values={inorder} from={iLo} to={iHi} marked={mid} markedLabel="root" />
    <Sequence title="Postorder" values={postorder} from={pLo} to={pHi} marked={postRoot} markedLabel="root" />
    <p className="cbt-legend">Shaded cells are the slice this call handles. The highlighted postorder cell is its root.</p>
    <section aria-label="Tree built so far">
      <h4>Tree so far</h4>
      <ul className="cbt-tree">
        {step.tree ? <Branch node={step.tree} label="root" current={step.rootVal} /> : <li className="cbt-empty">no node yet</li>}
      </ul>
    </section>
    <style>{`
      .cbt-scene{display:flex;flex-direction:column;gap:12px}
      .cbt-scene h4{margin:0 0 6px;font-size:12px}
      .cbt-seq{display:flex;gap:4px;flex-wrap:wrap}
      .cbt-cell{display:inline-flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;font-weight:600}
      .cbt-cell small{font-size:9px;font-weight:400}
      .cbt-cell--outside{opacity:.45}
      .cbt-cell--slice{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .cbt-cell--mark{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .cbt-legend{margin:0;font-size:12px;color:var(--text-muted)}
      .cbt-tree,.cbt-tree ul{list-style:none;margin:0;padding-left:18px}
      .cbt-tree li{position:relative}
      .cbt-node{display:inline-block;margin:3px 0;padding:3px 8px;border:1px solid #8b5cf6;border-radius:999px;background:#f5f3ff;color:#4c1d95;font-weight:700}
      .cbt-node em{font-style:normal;font-weight:400;font-size:10px;color:var(--text-muted)}
      .cbt-node--current{background:#fde68a;border-color:#d97706;color:#78350f}
      .cbt-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
