// Unique scene for Problem 173: the tree with the iterator stack and the values returned so far.
// It reads only the frame it is given. Trees larger than 63 slots are a visual limit: the list
// views still show the whole state, but the drawing is omitted.
const VISUAL_SLOT_LIMIT = 63
const WIDTH = 520
const ROW_GAP = 58

function layout(levels) {
  const positions = new Map()
  levels.forEach((value, index) => {
    if (value == null) return
    const depth = Math.floor(Math.log2(index + 1))
    const slot = index + 1 - 2 ** depth
    const slots = 2 ** depth
    positions.set(index, { x: ((slot + 0.5) / slots) * WIDTH, y: 28 + depth * ROW_GAP, value })
  })
  return positions
}

export default function BSTIteratorScene({ run, step }) {
  const levels = run.input
  const tooLarge = levels.length > VISUAL_SLOT_LIMIT
  const positions = tooLarge ? null : layout(levels)
  const height = positions ? Math.max(...[...positions.values()].map(p => p.y)) + 40 : 0
  const stackIds = new Set(step.stack.map(node => node.id))
  const topId = step.stack.length ? step.stack[step.stack.length - 1].id : null
  const visitedCount = step.visited.length

  return <div className="bst-scene">
    <p className="bst-message" role="status">{step.message}</p>
    {tooLarge ? <p className="bst-limit">Visual limit: the tree drawing shows up to {VISUAL_SLOT_LIMIT} array slots. The stack and output lists below still show the full state.</p>
      : <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label="Binary search tree with iterator state">
        {[...positions.entries()].flatMap(([index, pos]) => {
          const left = 2 * index + 1, right = 2 * index + 2
          return [left, right].filter(child => positions.has(child)).map(child => {
            const target = positions.get(child)
            return <line key={`e${index}-${child}`} x1={pos.x} y1={pos.y} x2={target.x} y2={target.y} className="bst-edge" />
          })
        })}
        {[...positions.entries()].map(([index, pos]) => {
          const onStack = stackIds.has(index)
          const isTop = topId === index
          const isCurrent = step.current === index
          const isPopped = step.popped === index
          const isDone = !onStack && !isCurrent && !isPopped && step.visited.includes(pos.value)
          const cls = ['bst-node', isTop ? 'is-top' : onStack ? 'is-stacked' : '', isCurrent ? 'is-current' : '', isPopped ? 'is-popped' : '', isDone ? 'is-returned' : ''].join(' ')
          return <g key={index} className={cls}>
            <circle cx={pos.x} cy={pos.y} r="16" />
            <text x={pos.x} y={pos.y + 4} textAnchor="middle">{pos.value}</text>
          </g>
        })}
      </svg>}
    <div className="bst-lists">
      <section aria-label="Iterator stack">
        <h4>Stack (top last)</h4>
        <div className="bst-stack">
          {step.stack.length === 0 ? <span className="bst-empty">empty</span>
            : step.stack.map((node, index) => <span key={`${index}-${node.id}`} className={`bst-chip${index === step.stack.length - 1 ? ' bst-chip--top' : ''}`}>{node.val}</span>)}
        </div>
      </section>
      <section aria-label="Values returned">
        <h4>Returned by next() ({visitedCount} of {run.result.length})</h4>
        <div className="bst-output">
          {step.visited.length === 0 ? <span className="bst-empty">none yet</span>
            : step.visited.map((value, index) => <span key={index} className="bst-chip bst-chip--out">{value}</span>)}
        </div>
      </section>
    </div>
    <style>{`
      .bst-scene{display:flex;flex-direction:column;gap:10px}
      .bst-scene h4{margin:0 0 6px;font-size:12px}
      .bst-message{margin:0;font-size:13px;font-weight:600}
      .bst-limit{margin:0;font-size:12px;color:var(--text-muted)}
      .bst-scene svg{width:100%;max-width:${WIDTH}px;height:auto}
      .bst-edge{stroke:var(--border);stroke-width:1.5}
      .bst-node circle{fill:var(--surface);stroke:var(--border);stroke-width:1.5}
      .bst-node text{font-size:12px;font-weight:700;fill:var(--text)}
      .bst-node.is-stacked circle{fill:#dbeafe;stroke:#2563eb;stroke-width:2}
      .bst-node.is-top circle{fill:#0ea5e9;stroke:#0369a1;stroke-width:3}
      .bst-node.is-top text{fill:#fff}
      .bst-node.is-current circle{stroke:#f59e0b;stroke-width:3}
      .bst-node.is-popped circle{fill:#fde68a;stroke:#b45309;stroke-width:3}
      .bst-node.is-returned circle{fill:#dcfce7;stroke:#16a34a}
      .bst-lists{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
      .bst-stack,.bst-output{display:flex;gap:4px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .bst-chip{padding:4px 8px;border:1px solid #2563eb;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-weight:700;font-size:12px}
      .bst-chip--top{background:#0ea5e9;color:#fff;border-color:#0369a1}
      .bst-chip--out{border-color:#16a34a;background:#dcfce7;color:#14532d}
      .bst-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
