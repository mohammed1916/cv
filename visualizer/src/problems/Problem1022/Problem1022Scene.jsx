import { makeTree } from './algorithm'

// Shows the tree as an indented list. Each node is marked as waiting, on the current path, visited, or a leaf that has
// been counted. The running total and the current path number are shown above the list.
export default function Problem1022Scene({ run, step }) {
  if (!run || !step) {
    return <section aria-label="Binary tree"><p>Press Play to walk from the root down to every leaf.</p></section>
  }
  const root = makeTree(run.input.tree)
  const rows = []
  const walk = (node, depth) => {
    if (!node) return
    rows.push({ node, depth })
    walk(node.left, depth + 1)
    walk(node.right, depth + 1)
  }
  walk(root, 0)
  return (
    <section aria-label="Binary tree" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', gap: 16, fontSize: 14, flexWrap: 'wrap' }}>
        <span>Path number: <strong>{step.path ?? '-'}</strong></span>
        <span>Running total: <strong>{step.total}</strong></span>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {rows.map(({ node, depth }) => {
          const isCurrent = step.node === node.id
          const isVisited = step.visited.includes(node.id)
          const isLeaf = !node.left && !node.right
          const background = isCurrent ? '#38bdf8' : isVisited ? '#bbf7d0' : '#e2e8f0'
          return (
            <li key={node.id} style={{ marginLeft: depth * 22 }}>
              <span role="listitem" aria-label={`node ${node.id}, value ${node.val}${isLeaf ? ', leaf' : ''}`}
                style={{ display: 'inline-flex', gap: 8, alignItems: 'center', padding: '4px 10px', borderRadius: 6, background, color: '#0f172a', fontSize: 14 }}>
                <strong>{node.val}</strong>{isLeaf ? ' leaf' : ''}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
