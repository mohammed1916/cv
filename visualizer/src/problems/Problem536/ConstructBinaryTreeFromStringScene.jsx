// Unique scene for Problem 536: the string with the read position, the stack of open nodes,
// and the tree built so far. It reads only the frame it is given, so seeking backward needs no history.

const GAP_X = 52
const GAP_Y = 64
const RADIUS = 18

// Places nodes by in-order rank (x) and depth (y), so the drawing never overlaps.
function layoutTree(nodes, rootId) {
  const byId = new Map(nodes.map(node => [node.id, node]))
  const position = new Map()
  let rank = 0
  let deepest = 0
  const place = (id, depth) => {
    if (id === null || id === undefined) return
    const node = byId.get(id)
    deepest = Math.max(deepest, depth)
    place(node.left, depth + 1)
    position.set(id, { x: RADIUS + 8 + rank * GAP_X, y: RADIUS + 8 + depth * GAP_Y })
    rank += 1
    place(node.right, depth + 1)
  }
  place(rootId, 0)
  return { byId, position, width: Math.max(1, rank) * GAP_X + RADIUS * 2 + 16, height: (deepest + 1) * GAP_Y + RADIUS }
}

export default function ConstructBinaryTreeFromStringScene({ run, step }) {
  const { byId, position, width, height } = layoutTree(step.nodes, step.rootId)
  const edges = []
  step.nodes.forEach(node => {
    ;['left', 'right'].forEach(side => {
      const from = position.get(node.id)
      const to = node[side] === null ? null : position.get(node[side])
      if (from && to) edges.push(<line key={`${node.id}-${side}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />)
    })
  })

  return <div className="ct-scene">
    <section aria-label="Input string">
      <h4>Input string</h4>
      <div className="ct-tape">
        {[...run.input].map((char, index) => (
          <span key={index} className={index === step.i && step.phase !== 'done' ? 'ct-char ct-char--now' : 'ct-char'}>{char}</span>
        ))}
        {step.phase === 'done' && <span className="ct-char ct-char--end">end</span>}
      </div>
      <p className="ct-note">{step.pending ? 'A "(" is open: the next value or ")" fills this group.' : 'No group is open.'}</p>
    </section>
    <section aria-label="Stack of open nodes">
      <h4>Stack of open nodes (top is last)</h4>
      <div className="ct-stack">
        {step.stack.length === 0 ? <span className="ct-empty">empty</span>
          : step.stack.map((id, index) => <span key={`${index}-${id}`} className={id === step.focus ? 'ct-stack-node ct-stack-node--focus' : 'ct-stack-node'}>{byId.get(id).value}</span>)}
      </div>
    </section>
    <section aria-label="Tree built so far">
      <h4>Tree built so far</h4>
      {step.nodes.length === 0 ? <span className="ct-empty">no nodes yet</span> : (
        <div className="ct-tree" style={{ width, height }}>
          <svg width={width} height={height} aria-hidden="true">{edges}</svg>
          {step.nodes.map(node => {
            const at = position.get(node.id)
            const onStack = step.stack.includes(node.id)
            const focus = node.id === step.focus
            return <span key={node.id} className={`ct-node${onStack ? ' ct-node--open' : ''}${focus ? ' ct-node--focus' : ''}`}
              style={{ left: at.x - RADIUS, top: at.y - RADIUS }}>{node.value}</span>
          })}
        </div>
      )}
    </section>
    <style>{`
      .ct-scene{display:flex;flex-direction:column;gap:12px}
      .ct-scene h4{margin:0 0 6px;font-size:12px}
      .ct-tape{display:flex;flex-wrap:wrap;gap:4px}
      .ct-char{padding:4px 7px;border:2px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px;font-weight:600}
      .ct-char--now{border-color:#0284c7;background:#dbeafe;color:#0c4a6e}
      .ct-char--end{font-style:italic;color:var(--text-muted)}
      .ct-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .ct-stack{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .ct-stack-node{padding:4px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#e0f2fe;font-family:monospace;font-size:12px;font-weight:700;color:#0f172a;}
      .ct-stack-node--focus{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .ct-empty{color:var(--text-muted);font-size:12px}
      .ct-tree{position:relative;overflow:auto;max-width:100%}
      .ct-tree svg{position:absolute;left:0;top:0}
      .ct-tree line{stroke:var(--text-muted);stroke-width:2}
      .ct-node{position:absolute;width:${RADIUS * 2}px;height:${RADIUS * 2}px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #0284c7;background:var(--surface2);font-family:monospace;font-size:11px;font-weight:700;box-sizing:border-box}
      .ct-node--open{background:#e0f2fe;color:#0f172a;}
      .ct-node--focus{background:#fbbf24;border-color:#b45309;color:#0f172a;}
    `}</style>
  </div>
}
