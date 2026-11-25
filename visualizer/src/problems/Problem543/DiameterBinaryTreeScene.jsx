import { useMemo } from 'react'
import { layoutTree } from './algorithm'

// Unique scene for Problem 543: the tree with each node's returned depth, the node being
// combined, and the running best path. It reads only the frame it is given.
export default function DiameterBinaryTreeScene({ run, step }) {
  const nodes = useMemo(() => layoutTree(run.input), [run.input])
  const maxDepth = nodes.reduce((max, node) => Math.max(max, node.depth), 0)
  const byId = useMemo(() => new Map(nodes.map(node => [node.id, node])), [nodes])
  const W = 520
  const H = 60 + maxDepth * 70
  const px = node => 20 + node.x * (W - 40)
  const py = node => 30 + node.depth * 70
  const active = step.activeId !== null ? byId.get(step.activeId) : null

  return <div className="dbt-scene">
    <section aria-label="Tree">
      <h4>Tree (returned depth in each node)</h4>
      {nodes.length === 0 ? <p className="dbt-text">The tree is empty, so the diameter is 0.</p>
        : <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Binary tree with computed depths">
          {nodes.map(node => [node.leftId, node.rightId].map(childId => {
            if (childId === null) return null
            const child = byId.get(childId)
            return <line key={`${node.id}-${childId}`} x1={px(node)} y1={py(node)} x2={px(child)} y2={py(child)} stroke="var(--text-muted)" strokeWidth={1.5} />
          }))}
          {nodes.map(node => {
            const isActive = step.activeId === node.id
            const finished = step.depths[node.id] !== undefined
            const fill = isActive ? '#fbbf24' : finished ? '#dcfce7' : 'var(--surface)'
            const stroke = isActive ? '#f59e0b' : finished ? '#22c55e' : 'var(--text-muted)'
            return <g key={node.id} aria-label={`node ${node.val}${finished ? `, depth ${step.depths[node.id]}` : ''}`}>
              <circle cx={px(node)} cy={py(node)} r={18} fill={fill} stroke={stroke} strokeWidth={2} />
              <text x={px(node)} y={py(node) + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">{node.val}</text>
              {finished && <text x={px(node) + 16} y={py(node) - 12} fontSize="11" fill="#15803d" fontWeight="700">d{step.depths[node.id]}</text>}
            </g>
          })}
        </svg>}
    </section>
    <section aria-label="Current combination">
      <h4>Current combination</h4>
      <p className="dbt-text">
        {active === null ? 'No node is being combined in this frame.'
          : step.leftDepth === null ? `Visiting node ${active.val}.`
            : step.rightDepth === null ? `Node ${active.val}: left depth ${step.leftDepth}.`
              : `Node ${active.val}: left ${step.leftDepth} + right ${step.rightDepth} = ${step.pathEdges} edges.`}
      </p>
    </section>
    <section aria-label="Best diameter">
      <h4>Best diameter so far</h4>
      <p className="dbt-best">{step.best}</p>
    </section>
    <style>{`
      .dbt-scene{display:flex;flex-direction:column;gap:12px}
      .dbt-scene h4{margin:0 0 6px;font-size:12px}
      .dbt-text{margin:0;font-size:12px;color:var(--text)}
      .dbt-best{margin:0;font-size:22px;font-weight:700;color:#0ea5e9;font-family:monospace}
    `}</style>
  </div>
}
