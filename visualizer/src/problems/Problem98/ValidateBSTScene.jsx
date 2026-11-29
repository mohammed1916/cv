// Unique visual for Problem 98: the tree with the open interval inherited by the active node.
// Nodes that passed their bounds check are green, the failing node is red, and the active node is outlined.
// It reads only the frame and the run's static layout, so seeking backward needs no history.
const W = 520
const H = 260
const R = 20

export default function ValidateBSTScene({ run, step }) {
  const nodes = run.nodes
  const byId = new Map(nodes.map(node => [node.id, node]))
  const stepX = W / (nodes.length + 1)
  const pos = node => ({ x: node.x * stepX, y: node.y * 66 + 34 })
  const passed = new Set(step.passed)
  const bound = value => (value === -Infinity ? '-∞' : value === Infinity ? '+∞' : String(value))
  const edges = nodes.flatMap(node => [node.left, node.right]
    .filter(id => id !== null)
    .map(id => ({ from: node, to: byId.get(id) })))

  const fill = node => {
    if (node.id === step.failedId) return '#fee2e2'
    if (passed.has(node.id)) return '#dcfce7'
    return 'var(--surface)'
  }
  const stroke = node => {
    if (node.id === step.failedId) return '#dc2626'
    if (node.id === step.activeId) return '#2563eb'
    return passed.has(node.id) ? '#16a34a' : 'var(--border)'
  }

  return <div className="vbst-scene">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Binary tree being validated" className="vbst-svg">
      {edges.map(({ from, to }) => {
        const a = pos(from)
        const b = pos(to)
        return <line key={`${from.id}-${to.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border)" strokeWidth="2" />
      })}
      {nodes.map(node => {
        const p = pos(node)
        const isActive = node.id === step.activeId
        return <g key={node.id} transform={`translate(${p.x},${p.y})`}>
          <circle r={R} fill={fill(node)} stroke={stroke(node)} strokeWidth={isActive ? 4 : 2} />
          <text textAnchor="middle" dy="5" fontSize="13" fontWeight="700" fill="var(--text)">{node.val}</text>
        </g>
      })}
    </svg>
    <div className="vbst-bounds" aria-live="polite">
      {step.low !== null && step.high !== null
        ? <span>Allowed interval: ({bound(step.low)}, {bound(step.high)})</span>
        : <span>Start: the whole number line is allowed.</span>}
    </div>
    <p className="vbst-legend">
      <span className="vbst-chip vbst-chip--ok">passed bounds</span>
      <span className="vbst-chip vbst-chip--bad">failed bounds</span>
      <span className="vbst-chip vbst-chip--active">active node</span>
    </p>
    {step.result !== null && <div className={`vbst-result ${step.result ? 'vbst-result--yes' : 'vbst-result--no'}`}>{step.result ? 'Valid BST' : 'Not a valid BST'}</div>}
    <style>{`
      .vbst-scene{display:flex;flex-direction:column;gap:10px}
      .vbst-svg{width:100%;height:auto;max-height:280px}
      .vbst-bounds{font-size:12px;font-family:monospace;color:var(--text-muted)}
      .vbst-legend{display:flex;flex-wrap:wrap;gap:6px;margin:0;font-size:11px}
      .vbst-chip{padding:2px 8px;border-radius:999px;border:1px solid var(--border)}
      .vbst-chip--ok{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .vbst-chip--bad{background:#fee2e2;border-color:#dc2626;color:#0f172a;}
      .vbst-chip--active{border:3px solid #2563eb}
      .vbst-result{padding:8px 10px;border-radius:6px;font-weight:700;font-size:13px}
      .vbst-result--yes{background:#dcfce7;color:#166534}
      .vbst-result--no{background:#fee2e2;color:#991b1b}
    `}</style>
  </div>
}
