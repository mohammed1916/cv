import { decodeTree } from './algorithm'

const CELL = 52
const ROW = 62
const PAD = 26

// Unique scene for Problem 501: the tree laid out in in-order sequence, the node being visited,
// and the running count of each value. It reads only the step it is given.
export default function FindModeInBSTScene({ run, step }) {
  const root = decodeTree(run.input)
  const positions = new Map()
  const ordered = []
  let slot = 0
  // Lay nodes out in in-order sequence so the left-to-right order matches the traversal.
  const place = (node, depth) => {
    if (!node) return
    place(node.left, depth + 1)
    const position = { node, depth, x: PAD + slot * CELL, y: PAD + depth * ROW }
    positions.set(node.id, position)
    ordered.push(position)
    slot += 1
    place(node.right, depth + 1)
  }
  place(root, 0)
  const depthMax = ordered.reduce((max, item) => Math.max(max, item.depth), 0)
  const width = PAD * 2 + Math.max(1, slot) * CELL
  const height = PAD * 2 + (depthMax + 1) * ROW
  const edges = ordered.flatMap(({ node }) => [node.left, node.right]
    .map((child, index) => child ? { from: node.id, to: child.id, side: index === 0 ? 'left' : 'right' } : null)
    .filter(Boolean))

  const entries = Object.entries(step.count).map(([value, occurrences]) => ({ value: Number(value), occurrences }))
    .sort((a, b) => a.value - b.value)

  return <div className="fm-scene">
    <p className="fm-note">In-order walk: left subtree, node, right subtree. Values are counted in this order.</p>
    <svg className="fm-tree" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Binary search tree">
      {edges.map(edge => {
        const a = positions.get(edge.from)
        const b = positions.get(edge.to)
        const active = step.traverseTo === edge.side && step.node === edge.from
        return <line key={`${edge.from}-${edge.to}`} x1={a.x + CELL / 2} y1={a.y + 14} x2={b.x + CELL / 2} y2={b.y + 14}
          className={active ? 'fm-edge fm-edge--active' : 'fm-edge'} />
      })}
      {ordered.map(({ node, x, y }) => {
        const occurrences = step.count[node.val] ?? 0
        const isCurrent = step.node === node.id
        const isMode = step.phase === 'done' && step.result.includes(node.val)
        const cls = ['fm-node', isCurrent && 'fm-node--current', isMode && 'fm-node--mode', occurrences > 0 && 'fm-node--seen'].filter(Boolean).join(' ')
        return <g key={node.id} className={cls}>
          <circle cx={x + CELL / 2} cy={y + 14} r={16} />
          <text x={x + CELL / 2} y={y + 19} textAnchor="middle">{node.val}</text>
          {occurrences > 0 && <text className="fm-badge" x={x + CELL / 2} y={y + 42} textAnchor="middle">×{occurrences}</text>}
        </g>
      })}
    </svg>
    <div className="fm-panels">
      <section aria-label="Value counts">
        <h4>Counts so far</h4>
        {entries.length === 0 ? <span className="fm-empty">no values counted yet</span> : (
          <ul className="fm-counts">
            {entries.map(({ value, occurrences }) => (
              <li key={value} className={occurrences === step.maxCount ? 'fm-count fm-count--top' : 'fm-count'}>{value}: {occurrences}</li>
            ))}
          </ul>
        )}
      </section>
      <div className="fm-max" role="status">
        Maximum count: {step.maxCount}
        {step.phase === 'done' && <div>Modes: [{step.result.join(', ')}]</div>}
      </div>
    </div>
    <p className="fm-status" role="status">{step.message}</p>
    <style>{`
      .fm-scene{display:flex;flex-direction:column;gap:10px;overflow-x:auto}
      .fm-note{margin:0;font-size:12px}
      .fm-tree{max-width:100%;height:auto}
      .fm-edge{stroke:var(--text-muted);stroke-width:1.5}
      .fm-edge--active{stroke:#f59e0b;stroke-width:3}
      .fm-node circle{fill:var(--surface);stroke:#8b5cf6;stroke-width:2}
      .fm-node text{fill:var(--text);font-size:13px;font-weight:700;font-family:monospace}
      .fm-node .fm-badge{font-size:11px;fill:var(--text-muted)}
      .fm-node--seen circle{fill:#ede9fe}
      .fm-node--current circle{stroke:#f59e0b;stroke-width:4}
      .fm-node--mode circle{fill:#dcfce7;stroke:#16a34a}
      .fm-panels{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start}
      .fm-scene h4{margin:0 0 6px;font-size:12px}
      .fm-counts{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}
      .fm-count{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
      .fm-count--top{border-color:#16a34a;background:#dcfce7;font-weight:700;color:#0f172a;}
      .fm-max{padding:8px 12px;border:2px solid #8b5cf6;border-radius:6px;font-weight:700;font-size:13px}
      .fm-status{margin:0;font-size:12px}
      .fm-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
