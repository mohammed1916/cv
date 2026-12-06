// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace } from './algorithm'
import { edgeExamples } from './learningSteps'

export { getLearningSteps } from './learningSteps'

function PointTable({ points, snapshot }) {
  return <table className="guided-table" aria-label="Points">
    <thead><tr><th>Point</th><th>x, y</th>{snapshot && <th>Distance to tree</th>}{snapshot && <th>In tree</th>}</tr></thead>
    <tbody>{points.map(([x, y], k) => <tr key={k} data-index={k}>
      <td>{k}</td><td>{x}, {y}</td>
      {snapshot && <td>{snapshot.dist[k] === null ? '∞' : snapshot.dist[k]}</td>}
      {snapshot && <td>{snapshot.inTree[k] ? 'yes' : 'no'}</td>}
    </tr>)}</tbody>
  </table>
}

// Plots the points on a Manhattan grid. Tree edges are solid, the point being attached or picked is highlighted.
function PointPlot({ points, snapshot, pick }) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1])
  const minX = Math.min(...xs) - 1, maxX = Math.max(...xs) + 1
  const minY = Math.min(...ys) - 1, maxY = Math.max(...ys) + 1
  const size = 260, pad = 20
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const sx = x => pad + ((x - minX) / span) * (size - 2 * pad)
  const sy = y => size - pad - ((y - minY) / span) * (size - 2 * pad)
  const edges = snapshot?.edges ?? []
  return <figure aria-label="Point plot" style={{ margin: '8px 0' }}>
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label="Points with tree edges">
      <rect x="0" y="0" width={size} height={size} fill="none" stroke="var(--border)" />
      {edges.map(([a, b], k) => <line key={`e${k}`} x1={sx(points[a][0])} y1={sy(points[a][1])} x2={sx(points[b][0])} y2={sy(points[b][1])} stroke="var(--primary)" strokeWidth="3" />)}
      {points.map(([x, y], k) => {
        const inTree = snapshot ? snapshot.inTree[k] : false
        const hot = pick !== undefined && pick === k
        return <g key={k}>
          <circle cx={sx(x)} cy={sy(y)} r={hot ? 8 : 6} fill={hot ? 'var(--accent, #f59e0b)' : inTree ? 'var(--primary)' : 'var(--surface)'} stroke="var(--text)" />
          <text x={sx(x) + 9} y={sy(y) - 7} fontSize="12" fill="var(--text)">{k}</text>
        </g>
      })}
    </svg>
    <figcaption>{snapshot ? `Filled points are in the tree. Lines are chosen links.` : 'Each point at its coordinates.'}</figcaption>
  </figure>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (edgeExamples[id]) {
    const input = edgeExamples[id]
    return <><PointPlot points={input.points} /><PointTable points={input.points} /><p role="status">Minimum total for this case: {buildTrace(input).result}</p></>
  }
  const snapshot = beat?.step?.snapshot
  if (snapshot) {
    const pick = beat.step.phase === 'pick' || beat.step.phase === 'attach' ? snapshot.u : undefined
    return <><PointPlot points={run.input.points} snapshot={snapshot} pick={pick} /><PointTable points={run.input.points} snapshot={snapshot} /><p>Running total: <strong>{snapshot.total}</strong></p></>
  }
  return <><PointPlot points={run.input.points} /><PointTable points={run.input.points} /></>
}
