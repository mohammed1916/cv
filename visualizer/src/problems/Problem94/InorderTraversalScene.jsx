// Unique scene for Problem 94: the tree with its inorder positions, the pending stack and the output so far.
// It reads only the frame it is given and the laid-out tree on the run.
const WIDTH = 520
const LEVEL = 70
const TOP = 34
const RADIUS = 20
const MARGIN = 36

export default function InorderTraversalScene({ run, step }) {
  const { nodes, edges, count, depth } = run.tree
  const height = TOP + depth * LEVEL + RADIUS + 16
  const xOf = x => (count <= 1 ? WIDTH / 2 : MARGIN + (x * (WIDTH - MARGIN * 2)) / (count - 1))
  const yOf = y => TOP + y * LEVEL
  const byId = new Map(nodes.map(node => [node.id, node]))
  const stackSet = new Set(step.stackIds)
  const visited = new Set(step.visitedIds)
  const fill = id => (id === step.currentId ? '#f59e0b' : stackSet.has(id) ? '#a78bfa' : visited.has(id) ? '#34d399' : 'var(--surface2)')
  const stroke = id => (id === step.currentId ? '#b45309' : stackSet.has(id) ? '#6d28d9' : visited.has(id) ? '#059669' : 'var(--text-muted)')

  return <div className="ino-scene">
    {nodes.length === 0 ? <p className="ino-empty">The tree is empty.</p> : <svg width={WIDTH} height={height} viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label="Binary tree" className="ino-svg">
      {edges.map(edge => {
        const a = byId.get(edge.from)
        const b = byId.get(edge.to)
        return <line key={`${edge.from}-${edge.to}`} x1={xOf(a.x)} y1={yOf(a.y)} x2={xOf(b.x)} y2={yOf(b.y)} stroke="var(--text-muted)" strokeWidth={2} />
      })}
      {nodes.map(node => <g key={node.id}>
        <circle cx={xOf(node.x)} cy={yOf(node.y)} r={RADIUS} fill={fill(node.id)} stroke={stroke(node.id)} strokeWidth={3} />
        <text x={xOf(node.x)} y={yOf(node.y) + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={node.id === step.currentId || visited.has(node.id) || stackSet.has(node.id) ? '#111827' : 'var(--text)'}>{node.val}</text>
      </g>)}
    </svg>}
    <div className="ino-panels">
      <section aria-label="Stack">
        <h4>Stack (top first)</h4>
        <div className="ino-stack">
          {step.stackVals.length === 0 ? <span className="ino-empty">empty</span>
            : [...step.stackVals].reverse().map((val, index) => <span key={`${index}-${val}`} className="ino-pill ino-pill--stack">{val}</span>)}
        </div>
      </section>
      <section aria-label="Result so far">
        <h4>Result ({step.result.length} of {run.result.length})</h4>
        <div className="ino-stack">
          {step.result.length === 0 ? <span className="ino-empty">none yet</span>
            : step.result.map((val, index) => <span key={`${index}-${val}`} className={`ino-pill${index === step.result.length - 1 && step.phase === 'pop_visit' ? ' ino-pill--new' : ''}`}>{val}</span>)}
        </div>
      </section>
    </div>
    <style>{`
      .ino-scene{display:flex;flex-direction:column;gap:12px}
      .ino-svg{max-width:100%;height:auto;background:var(--code-bg);border-radius:8px}
      .ino-panels{display:flex;flex-wrap:wrap;gap:16px}
      .ino-panels section{min-width:140px;flex:1}
      .ino-scene h4{margin:0 0 6px;font-size:12px}
      .ino-stack{display:flex;flex-wrap:wrap;gap:6px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .ino-pill{padding:4px 10px;border:1px solid #86efac;border-radius:999px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:12px}
      .ino-pill--stack{border-color:#a78bfa;background:#ede9fe;color:#5b21b6}
      .ino-pill--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .ino-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
