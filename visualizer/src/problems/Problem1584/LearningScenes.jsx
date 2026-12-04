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

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (edgeExamples[id]) {
    const input = edgeExamples[id]
    return <><PointTable points={input.points} /><p role="status">Minimum total for this case: {buildTrace(input).result}</p></>
  }
  const snapshot = beat?.step?.snapshot
  if (snapshot) return <><PointTable points={run.input.points} snapshot={snapshot} /><p>Running total: <strong>{snapshot.total}</strong></p></>
  return <PointTable points={run.input.points} />
}
