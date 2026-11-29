// Unique scene for Problem 95: a grid of the trees built so far, with the current root's trees highlighted.
// Visual limit: only the first MAX_CELLS trees are drawn, so large n stays readable. The count is always shown.
const MAX_CELLS = 24
const CELL_W = 150
const CELL_H = 140
const PAD_X = 22
const PAD_Y = 26
const RADIUS = 14

// Lays out one tree: x is the inorder position, y is the depth. Returns drawable nodes and edges.
function layoutTree(tree) {
  const nodes = []
  const edges = []
  let depthMax = 0
  const walk = (node, depth) => {
    if (!node) return null
    depthMax = Math.max(depthMax, depth)
    const left = walk(node.left, depth + 1)
    const self = { id: nodes.length, val: node.val, depth }
    nodes.push(self)
    if (left !== null) edges.push({ from: left.id, to: self.id })
    const right = walk(node.right, depth + 1)
    if (right !== null) edges.push({ from: self.id, to: right.id })
    return self
  }
  walk(tree, 0)
  const count = nodes.length
  const innerW = CELL_W - PAD_X * 2
  const innerH = CELL_H - PAD_Y * 2
  const xStep = count > 1 ? innerW / (count - 1) : 0
  const yStep = depthMax > 0 ? innerH / depthMax : 0
  // Assign x from the order the nodes were pushed (inorder), so each id is its inorder index.
  const laidOut = nodes.map((node, index) => ({ ...node, x: PAD_X + (count > 1 ? index * xStep : innerW / 2), y: PAD_Y + node.depth * yStep }))
  return { nodes: laidOut, edges }
}

function TreeCell({ tree, highlight }) {
  const { nodes, edges } = layoutTree(tree)
  const byId = new Map(nodes.map(node => [node.id, node]))
  return <div className={`ubst-cell${highlight ? ' ubst-cell--hot' : ''}`}>
    <svg width={CELL_W} height={CELL_H} viewBox={`0 0 ${CELL_W} ${CELL_H}`} role="img" aria-label={`Tree with root ${tree.val}`}>
      {edges.map(edge => {
        const a = byId.get(edge.from)
        const b = byId.get(edge.to)
        return <line key={`${edge.from}-${edge.to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--text-muted)" strokeWidth={1.5} />
      })}
      {nodes.map(node => <g key={node.id}>
        <circle cx={node.x} cy={node.y} r={RADIUS} fill={node.depth === 0 ? '#fde68a' : 'var(--surface2)'} stroke="var(--text-muted)" strokeWidth={2} />
        <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--text)">{node.val}</text>
      </g>)}
    </svg>
    <small>root {tree.val}</small>
  </div>
}

export default function UniqueBinarySearchTreesIIScene({ run, step }) {
  const shown = step.trees.slice(0, MAX_CELLS)
  return <div className="ubst-scene">
    <p className="ubst-count" role="status">
      {step.phase === 'done' ? 'Final: ' : 'So far: '}{step.trees.length} tree(s) for n = {run.input}
      {step.root !== null && step.root !== undefined ? `, choosing root ${step.root}` : ''}
    </p>
    {step.trees.length > MAX_CELLS && <p className="ubst-limit">Visual limit: showing the first {MAX_CELLS} of {step.trees.length} trees. The count above is complete.</p>}
    <div className="ubst-grid">
      {shown.length === 0 ? <span className="ubst-empty">No trees yet.</span>
        : shown.map((tree, index) => <TreeCell key={index} tree={tree} highlight={step.root !== null && tree.val === step.root} />)}
    </div>
    {step.leftCount !== null && step.leftCount !== undefined && step.root !== null && <p className="ubst-split">
      Root {step.root}: left {step.leftCount} × right {step.rightCount} = {step.leftCount * step.rightCount} new tree(s)
    </p>}
    <style>{`
      .ubst-scene{display:flex;flex-direction:column;gap:10px}
      .ubst-count{margin:0;font-weight:700}
      .ubst-limit,.ubst-split{margin:0;font-size:12px;color:var(--text-muted)}
      .ubst-grid{display:flex;flex-wrap:wrap;gap:8px}
      .ubst-cell{display:flex;flex-direction:column;align-items:center;border:1px solid var(--border);border-radius:10px;background:var(--code-bg);padding:4px}
      .ubst-cell--hot{border:2px solid #10b981;background:#ecfdf5;color:#0f172a;}
      .ubst-cell small{font-size:10px;color:var(--text-muted)}
      .ubst-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
