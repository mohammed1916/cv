// Tree view: nodes sit at their inorder rank (left to right) and their depth (top to bottom),
// so the sorted order is visible and the compared neighbours sit next to each other.
const NODE_GAP = 56
const LEVEL_GAP = 66

function layout(root) {
  const nodes = []
  const edges = []
  let order = 0
  function walk(node, depth) {
    if (!node) return null
    const left = walk(node.left, depth + 1)
    const record = { val: node.val, depth, order: order++ }
    const right = walk(node.right, depth + 1)
    nodes.push(record)
    if (left) edges.push([record, left])
    if (right) edges.push([record, right])
    return record
  }
  walk(root, 0)
  const maxDepth = nodes.reduce((max, node) => Math.max(max, node.depth), 0)
  return { nodes, edges, width: nodes.length * NODE_GAP + 24, height: (maxDepth + 1) * LEVEL_GAP + 24 }
}

const x = node => 24 + node.order * NODE_GAP + NODE_GAP / 2
const y = node => 24 + node.depth * LEVEL_GAP

export default function MinimumAbsoluteDifferenceInBSTScene({ step }) {
  if (!step || !step.root) return null
  const { nodes, edges, width, height } = layout(step.root)
  const isVisited = node => node.order < step.sequence.length
  const isCurrent = node => step.currentIndex >= 0 && node.order === step.currentIndex
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
      <div style={{ overflowX: 'auto' }}>
        <svg width={width} height={height} role="img" aria-label="Binary search tree in inorder layout">
          {edges.map(([from, to], index) => (
            <line key={`edge-${index}`} x1={x(from)} y1={y(from)} x2={x(to)} y2={y(to)} stroke="var(--border, #94a3b8)" strokeWidth={2} />
          ))}
          {nodes.map(node => {
            const current = isCurrent(node)
            const done = isVisited(node)
            return (
              <g key={`node-${node.order}`}>
                <circle cx={x(node)} cy={y(node)} r={20}
                  fill={current ? '#fde68a' : done ? '#bae6fd' : 'var(--surface2, #f1f5f9)'}
                  stroke={current ? '#b45309' : done ? '#0284c7' : '#64748b'} strokeWidth={current ? 3 : 2} />
                <text x={x(node)} y={y(node) + 5} textAnchor="middle" fontSize={13} fontWeight={600} fontFamily="monospace" fill="#0f172a">{node.val}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Inorder sequence (processed so far)</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {step.sequence.length === 0 && <span style={{ fontSize: 12, opacity: 0.7 }}>None yet</span>}
          {step.sequence.map((value, index) => (
            <span key={`seq-${index}`} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #0284c7', fontFamily: 'monospace', fontSize: 13 }}>{value}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10 }}>
        <Tile label="Previous (prev)" value={step.prev ?? 'none'} />
        <Tile label="Current node" value={step.current ?? '—'} />
        <Tile label="Difference" value={step.diff ?? '—'} />
        <Tile label="Best so far" value={step.best ?? '∞'} strong />
      </div>
      <div style={{ fontSize: 12, opacity: 0.85 }}>{step.message}</div>
    </div>
  )
}

function Tile({ label, value, strong }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', textAlign: 'center' }}>
      <div style={{ fontSize: 11, opacity: 0.75 }}>{label}</div>
      <div style={{ fontSize: strong ? 22 : 16, fontWeight: 700, fontFamily: 'monospace' }}>{value}</div>
    </div>
  )
}
