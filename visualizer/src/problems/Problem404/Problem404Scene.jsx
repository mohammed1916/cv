// Unique scene for Sum of Left Leaves: the tree drawn by path, the node being visited,
// leaves that were added (left leaves), and the running total. It reads only run and step.
// Layout: nodes are placed by in-order index (x) and depth (y), computed from run.input.
import { useMemo } from 'react'

function layoutTree(root) {
  const positions = new Map()
  let counter = 0
  let maxDepth = 0
  function walk(node, path, depth) {
    if (!node) return
    maxDepth = Math.max(maxDepth, depth)
    walk(node.left, `${path}L`, depth + 1)
    positions.set(path, { x: counter++, y: depth, val: node.val, leaf: !node.left && !node.right })
    walk(node.right, `${path}R`, depth + 1)
  }
  walk(root, '', 0)
  return { positions, count: counter, maxDepth }
}

export default function Problem404Scene({ run, step }) {
  const { positions, count, maxDepth } = useMemo(() => layoutTree(run.input), [run.input])
  const X = 56
  const Y = 64
  const width = Math.max(1, count) * X + 40
  const height = (maxDepth + 1) * Y + 30
  const coordinate = path => {
    const pos = positions.get(path)
    return pos ? { x: 20 + pos.x * X + X / 2, y: 20 + pos.y * Y } : null
  }
  const visited = new Set(step.visited)
  const leaves = new Set(step.leftLeaves)
  const current = step.path

  return <div className="lsl-scene">
    <section aria-label="Tree">
      <h4>Tree (left children are marked L in each path)</h4>
      <div className="lsl-tree-wrap">
        <svg width={width} height={height} role="img" aria-label="Binary tree with current node highlighted">
          {[...positions.keys()].filter(path => path !== '').map(path => {
            const parent = path.slice(0, -1)
            const from = coordinate(parent)
            const to = coordinate(path)
            return <line key={`e-${path}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--border)" strokeWidth="2" />
          })}
          {[...positions.entries()].map(([path, pos]) => {
            const { x, y } = coordinate(path)
            const isCurrent = path === current
            const isLeaf = leaves.has(path)
            const seen = visited.has(path)
            const fill = isLeaf ? '#d1fae5' : isCurrent ? '#fee2e2' : seen ? '#dbeafe' : 'var(--surface2)'
            const stroke = isLeaf ? '#10b981' : isCurrent ? '#dc2626' : seen ? '#0284c7' : 'var(--border)'
            return <g key={`n-${path}`}>
              <circle cx={x} cy={y} r={18} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 3 : 2} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">{pos.val}</text>
              {path.endsWith('L') && <text x={x} y={y - 24} textAnchor="middle" fontSize="10" fill="#0284c7">L</text>}
            </g>
          })}
        </svg>
      </div>
    </section>

    <section aria-label="Running total">
      <h4>Running total: {step.total}</h4>
      <p className="lsl-line">
        {step.path == null ? 'Not yet at a node.'
          : step.val == null ? `At an empty ${step.path === '' ? 'root' : step.path} child.`
            : <>Node <strong>{step.val}</strong> at {step.path === '' ? 'root' : step.path}, {step.isLeft ? 'a left child' : 'not a left child'}.</>}
      </p>
    </section>

    <section aria-label="Left leaves found">
      <h4>Left leaves added ({step.leftLeaves.length})</h4>
      <div className="lsl-list">
        {step.leftLeaves.length === 0 ? <span className="lsl-empty">none yet</span>
          : step.leftLeaves.map(path => <span key={path} className="lsl-chip">{positions.get(path)?.val}</span>)}
      </div>
    </section>

    <style>{`
      .lsl-scene{display:flex;flex-direction:column;gap:12px;font-size:13px}
      .lsl-scene h4{margin:0 0 6px;font-size:12px}
      .lsl-tree-wrap{overflow:auto;border:1px solid var(--border);border-radius:8px;background:var(--surface);padding:8px}
      .lsl-line{margin:0;color:var(--text)}
      .lsl-list{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .lsl-chip{padding:4px 10px;border:1px solid #10b981;border-radius:999px;background:#d1fae5;color:#065f46;font-weight:700}
      .lsl-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
