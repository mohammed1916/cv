// Unique scene for Problem 538: the BST drawn in place, each key showing its original value and,
// once visited, the running-total value. It reads only the frame it is given.

const GAP_X = 58
const GAP_Y = 70
const RADIUS = 20

// Places nodes by in-order rank (x) and depth (y). In-order rank is what a BST diagram should show.
function layoutTree(nodes, rootId) {
  const byId = new Map(nodes.map(node => [node.id, node]))
  const position = new Map()
  let rank = 0
  let deepest = 0
  const place = (id, depth) => {
    if (id === null || id === undefined) return
    deepest = Math.max(deepest, depth)
    place(byId.get(id).left, depth + 1)
    position.set(id, { x: RADIUS + 8 + rank * GAP_X, y: RADIUS + 8 + depth * GAP_Y })
    rank += 1
    place(byId.get(id).right, depth + 1)
  }
  place(rootId, 0)
  return { byId, position, width: Math.max(1, rank) * GAP_X + RADIUS * 2 + 16, height: (deepest + 1) * GAP_Y + RADIUS }
}

export default function GreaterTreeScene({ run, step }) {
  const { byId, position, width, height } = layoutTree(step.nodes, step.rootId)
  const edges = []
  step.nodes.forEach(node => {
    ;['left', 'right'].forEach(side => {
      const from = position.get(node.id)
      const to = node[side] === null ? null : position.get(node[side])
      if (from && to) edges.push(<line key={`${node.id}-${side}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />)
    })
  })

  return <div className="gt-scene">
    <section aria-label="Tree">
      <h4>Binary search tree (keys in order from left to right)</h4>
      {step.nodes.length === 0 ? <span className="gt-empty">empty tree</span> : (
        <div className="gt-tree" style={{ width, height }}>
          <svg width={width} height={height} aria-hidden="true">{edges}</svg>
          {step.nodes.map(node => {
            const at = position.get(node.id)
            return <div key={node.id} className={`gt-node gt-node--${node.state}`} style={{ left: at.x - RADIUS, top: at.y - RADIUS }}>
              <strong>{node.value}</strong>
              {node.value !== node.original && <small>was {node.original}</small>}
            </div>
          })}
        </div>
      )}
    </section>
    <section aria-label="Running total">
      <h4>Running total</h4>
      <div className="gt-total">
        <span>total</span>
        <strong>{step.total}</strong>
        <em>{step.focus === null ? 'no current node' : `current node: ${byId.get(step.focus).original}`}</em>
      </div>
    </section>
    <section aria-label="Visited order">
      <h4>Visited in reverse in-order ({step.visited.length} of {step.nodes.length})</h4>
      <div className="gt-visited">
        {step.visited.length === 0 ? <span className="gt-empty">none yet</span>
          : step.visited.map((id, index) => <span key={`${index}-${id}`} className="gt-chip">{byId.get(id).original}→{byId.get(id).value}</span>)}
      </div>
      <p className="gt-note">Keys change only when they are visited, so the right-to-left running sum stays correct.</p>
    </section>
    <style>{`
      .gt-scene{display:flex;flex-direction:column;gap:12px}
      .gt-scene h4{margin:0 0 6px;font-size:12px}
      .gt-tree{position:relative;overflow:auto;max-width:100%}
      .gt-tree svg{position:absolute;left:0;top:0}
      .gt-tree line{stroke:var(--text-muted);stroke-width:2}
      .gt-node{position:absolute;width:${RADIUS * 2}px;height:${RADIUS * 2}px;border-radius:50%;border:2px solid var(--text-muted);background:var(--surface2);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:monospace;font-size:11px;box-sizing:border-box}
      .gt-node small{font-size:9px;color:var(--text-muted);white-space:nowrap;position:absolute;top:${RADIUS * 2 + 2}px}
      .gt-node--waiting{opacity:.75}
      .gt-node--current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .gt-node--done{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .gt-total{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
      .gt-total span{font-size:11px;color:var(--text-muted)}
      .gt-total strong{font-family:monospace;font-size:22px;color:#178740}
      .gt-total em{font-size:12px;color:var(--text-muted);font-style:normal}
      .gt-visited{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .gt-chip{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-family:monospace;font-size:12px;font-weight:700}
      .gt-empty,.gt-note{color:var(--text-muted);font-size:12px;margin:4px 0 0}
    `}</style>
  </div>
}
