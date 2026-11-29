import HeapTreeView from '../../components/shared/HeapTreeView'

// Unique scene for Problem 272: the tree with its in-order walk, the sorted strip with the
// two pointers around the target, and the values picked so far.
export default function ClosestKBstScene({ run, step }) {
  const { values, target, k } = run.input
  const visited = new Set(run.order.slice(0, step.collected))
  const chosen = new Set(run.result.slice(0, step.picked).map(value => value))
  const markFor = index => {
    const cls = []
    if (index === step.current) cls.push('htv-node--current')
    else if (visited.has(index)) cls.push('htv-node--visited')
    if (chosen.has(values[index]) && visited.has(index)) cls.push('htv-node--chosen')
    return cls.join(' ')
  }
  const strip = run.sorted.slice(0, step.collected)
  const picked = run.result.slice(0, step.picked)
  return <div className="ckbst-scene">
    <p className="ckbst-facts">Target <b>{target}</b> · need <b>{k}</b> · chosen <b>{picked.length ? picked.join(', ') : 'none'}</b></p>
    <HeapTreeView values={values} markFor={markFor} />
    <h4 className="ckbst-label">Sorted so far (left pointer L, right pointer R)</h4>
    <ol className="ckbst-strip" aria-label="Sorted values collected so far">
      {strip.map((value, position) => <li key={position} className={[
        position === step.lo ? 'is-left' : '',
        position === step.hi ? 'is-right' : '',
      ].filter(Boolean).join(' ')}>
        {value}
        {position === step.lo && <small>L</small>}
        {position === step.hi && <small>R</small>}
      </li>)}
    </ol>
    <p className="ckbst-legend">Purple: visited in order. Green: already chosen. Outlined: current node. Pointers show the two candidate sides.</p>
    <style>{`
      .ckbst-scene{display:flex;flex-direction:column;gap:10px}
      .ckbst-facts,.ckbst-legend{margin:0;font-size:12px}
      .ckbst-label{margin:4px 0 0;font-size:12px}
      .ckbst-strip{display:flex;flex-wrap:wrap;gap:4px;margin:0;padding:0;list-style:none}
      .ckbst-strip li{position:relative;min-width:30px;padding:4px 6px;border:1px solid var(--border,#cbd5e1);border-radius:4px;text-align:center;font-size:12px;font-weight:600}
      .ckbst-strip li small{display:block;font-size:10px;color:var(--text-muted,#6b7280)}
      .ckbst-strip .is-left{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .ckbst-strip .is-right{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
    `}</style>
  </div>
}
