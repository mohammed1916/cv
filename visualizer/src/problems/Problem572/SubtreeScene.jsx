// Two trees side by side. The main tree highlights the node being checked, the matching node, and the
// nodes already searched. The subRoot tree stays fixed as the pattern to match.

const SLOT = 44

// In-order x positions and depth-based y positions, so every node has a stable place.
function layoutTree(tree) {
  const positions = new Map()
  let x = 0
  let maxDepth = 0
  function walk(node, depth) {
    if (!node) return
    maxDepth = Math.max(maxDepth, depth)
    walk(node.left, depth + 1)
    positions.set(node.id, { x: x++, y: depth, node })
    walk(node.right, depth + 1)
  }
  walk(tree, 0)
  return { positions, width: Math.max(x, 1), height: maxDepth + 1 }
}

function TreeDrawing({ tree, label, step, role }) {
  const { positions, width, height } = layoutTree(tree)
  const edges = []
  positions.forEach(({ x, y, node }) => {
    ;[node.left, node.right].forEach(child => {
      if (child && positions.has(child.id)) {
        const target = positions.get(child.id)
        edges.push({ key: `${node.id}-${child.id}`, x1: x, y1: y, x2: target.x, y2: target.y })
      }
    })
  })
  const pad = 22
  const canvasWidth = width * SLOT + pad * 2
  const canvasHeight = height * SLOT + pad * 2

  return (
    <section aria-label={label} style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>{label}</div>
      {!tree ? <div style={{ fontSize: 13 }}>Empty</div> : (
        <div style={{ position: 'relative', width: canvasWidth, height: canvasHeight }}>
          <svg width={canvasWidth} height={canvasHeight} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
            {edges.map(edge => (
              <line key={edge.key}
                x1={edge.x1 * SLOT + pad} y1={edge.y1 * SLOT + pad}
                x2={edge.x2 * SLOT + pad} y2={edge.y2 * SLOT + pad}
                stroke="var(--text-muted)" strokeWidth={2} />
            ))}
          </svg>
          {[...positions.values()].map(({ x, y, node }) => {
            const isChecking = role === 'main' && step?.checkId === node.id
            const isMatch = role === 'main' && step?.matchId === node.id
            const isVisited = role === 'main' && (step?.visited ?? []).includes(node.id)
            const border = isMatch ? '#22c55e' : isChecking ? '#f59e0b' : isVisited ? 'var(--text-muted)' : 'var(--border, #64748b)'
            return (
              <div key={node.id} style={{
                position: 'absolute', left: x * SLOT + pad - 18, top: y * SLOT + pad - 18,
                width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: `2px solid ${border}`, background: isMatch ? 'rgba(34,197,94,0.18)' : isChecking ? 'rgba(245,158,11,0.18)' : 'var(--surface2)',
                fontFamily: 'monospace', fontSize: 13, fontWeight: 700, opacity: role === 'main' && step && !isVisited && !isChecking && !isMatch && (step.visited ?? []).length > 0 ? 0.6 : 1,
              }}>{node.val}</div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default function SubtreeScene({ run, step }) {
  const { root, sub } = run.input
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16, height: '100%', overflow: 'auto' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <TreeDrawing tree={root} label="Main tree (search every node)" step={step} role="main" />
        <TreeDrawing tree={sub} label="subRoot (pattern to match)" step={step} role="sub" />
      </div>
      <div style={{ fontSize: 13, padding: 12, borderRadius: 6, background: 'var(--surface2)' }} aria-live="polite">
        {step?.message ?? 'Press Play to begin.'}
      </div>
      {step?.result === true && <div style={{ padding: 10, borderRadius: 6, border: '2px solid #22c55e', fontWeight: 700 }}>Subtree found</div>}
      {step?.phase === 'done' && step?.result === false && <div style={{ padding: 10, borderRadius: 6, border: '2px solid #f87171', fontWeight: 700 }}>Not a subtree</div>}
    </div>
  )
}
