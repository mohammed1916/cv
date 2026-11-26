// Shared tree drawing for traversal scenes. Nodes sit at their in-order position (x) and depth (y),
// so no two nodes overlap. `markers` maps node ids to a state: 'current', 'done', 'stacked' or 'pushed'.
// Every state is also named in the caller's text, so colour is never the only cue.

function placeNodes(root) {
  const nodes = []
  let column = 0
  const visit = (node, depth) => {
    if (!node) return
    visit(node.left, depth + 1)
    nodes.push({ id: node.id, val: node.val, x: column++, y: depth, left: node.left?.id, right: node.right?.id })
    visit(node.right, depth + 1)
  }
  visit(root, 0)
  return nodes
}

const SPACING = 52
const ROW = 58
const RADIUS = 18

export default function TreeTraversalView({ root, markers = {}, label = 'Binary tree' }) {
  if (!root) return <p className="ttv-empty">The tree is empty.</p>
  const nodes = placeNodes(root)
  const byId = new Map(nodes.map(node => [node.id, node]))
  const width = Math.max(1, nodes.length) * SPACING + 24
  const height = (Math.max(...nodes.map(node => node.y)) + 1) * ROW + 16
  const px = node => node.x * SPACING + 24
  const py = node => node.y * ROW + 24
  const edges = []
  nodes.forEach(node => {
    ;[node.left, node.right].forEach(childId => {
      if (childId !== undefined) {
        const child = byId.get(childId)
        edges.push({ key: `${node.id}-${childId}`, x1: px(node), y1: py(node), x2: px(child), y2: py(child) })
      }
    })
  })
  return <div className="ttv-scroll">
    <svg role="img" aria-label={label} width={width} height={height} className="ttv-svg">
      {edges.map(edge => <line key={edge.key} x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2} className="ttv-edge" />)}
      {nodes.map(node => {
        const state = markers[node.id] ?? ''
        return <g key={node.id} className={`ttv-node${state ? ` ttv-node--${state}` : ''}`} data-state={state}>
          <circle cx={px(node)} cy={py(node)} r={RADIUS} />
          <text x={px(node)} y={py(node)} textAnchor="middle" dy="0.35em">{node.val}</text>
        </g>
      })}
    </svg>
    <style>{`
      .ttv-scroll{overflow-x:auto;padding:4px 0}
      .ttv-svg{display:block;margin:0 auto;border:1px solid var(--border);border-radius:8px;background:var(--surface)}
      .ttv-edge{stroke:var(--text-muted);stroke-width:2;stroke-linecap:round}
      .ttv-node circle{fill:var(--surface2);stroke:var(--border);stroke-width:2}
      .ttv-node text{font-size:13px;font-weight:700;fill:var(--text);pointer-events:none}
      .ttv-node--stacked circle{stroke:#d97706;stroke-width:3;stroke-dasharray:4 3}
      .ttv-node--pushed circle{stroke:#d97706;stroke-width:3}
      .ttv-node--done circle{fill:#86efac;stroke:#16a34a}
      .ttv-node--done text{fill:#14532d}
      .ttv-node--current circle{fill:#2563eb;stroke:#1d4ed8;stroke-width:3}
      .ttv-node--current text{fill:#fff}
      .ttv-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
