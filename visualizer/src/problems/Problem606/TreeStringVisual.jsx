import { layoutTree } from '../../components/shared/treeLayout.js'

// Draws the tree once per frame: written nodes are filled, the node being written is highlighted,
// and the output text so far is shown with each bracket marked, so the grouping is visible.
export default function TreeStringVisual({ run, step }) {
  const layout = layoutTree(run.root)
  const index = run.frames.indexOf(step)
  const written = new Set(run.frames.slice(0, index + 1).map(frame => frame.current).filter(id => id != null))
  const text = step.text ?? ''
  const current = step.current
  const where = step.phase !== 'write' ? '' : step.depth === 0 ? 'root' : `${step.slot} child of ${step.parent}`
  return <section className="tree-string" aria-label="Tree to string" style={{ display: 'grid', gap: 12 }}>
    <svg role="img" aria-label="Binary tree" width={layout.width} height={layout.height} style={{ maxWidth: '100%', height: 'auto' }}>
      {layout.edges.map(edge => {
        const a = layout.positions.get(edge.from), b = layout.positions.get(edge.to)
        return <line key={`${edge.from}-${edge.to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border)" strokeWidth={2} />
      })}
      {[...layout.positions.values()].map(({ x, y, node }) => {
        const isCurrent = node.id === current
        const isWritten = written.has(node.id)
        return <g key={node.id} data-value={node.value} data-state={isCurrent ? 'current' : isWritten ? 'written' : 'pending'}>
          <circle cx={x} cy={y} r={layout.radius} fill={isCurrent ? 'var(--primary)' : isWritten ? 'var(--surface2)' : 'transparent'} stroke={isCurrent ? 'var(--text)' : 'var(--border)'} strokeWidth={isCurrent ? 3 : 1.5} />
          <text x={x} y={y + 5} textAnchor="middle" fontFamily="monospace" fill={isWritten || isCurrent ? 'var(--text)' : 'var(--text-dim)'}>{node.value}</text>
        </g>
      })}
    </svg>
    <div aria-label="Output so far" style={{ display: 'grid', gap: 4 }}>
      <small style={{ color: 'var(--text-dim)' }}>{where ? `Writing ${where}` : 'Output so far'}</small>
      <code data-testid="tree-string-text" style={{ fontSize: 16, padding: '6px 8px', border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', overflowWrap: 'anywhere' }}>
        {[...text].map((ch, i) => <span key={i} style={{ color: ch === '(' || ch === ')' ? 'var(--primary)' : 'var(--text)', fontWeight: ch === '(' || ch === ')' ? 700 : 400 }}>{ch}</span>)}
        {text === '' && <em style={{ color: 'var(--text-dim)' }}>empty</em>}
      </code>
    </div>
  </section>
}
