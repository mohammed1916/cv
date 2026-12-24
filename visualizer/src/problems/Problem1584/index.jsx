import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { edgeExamples } from './learningSteps'

const EXAMPLE_LABELS = {
  'edge-one-point': 'One point',
  'edge-two-points': 'Two points',
  'edge-collinear': 'Collinear points',
  'edge-negative-coordinates': 'Negative coordinates',
  'edge-ties': 'Equal link lengths',
  'edge-hub-centre': 'A central hub',
}

const definition = {
  number: '1584',
  phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap,
  inputLabel: 'Object with points (JSON list of [x, y])',
  url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/',
  complexity: 'O(n^2) time and O(n) space with Prim\'s algorithm and Manhattan distances. The visualization caps n at 15.',
  question: "Connect all points with the cheapest total Manhattan distance.",
  intuition: 'Grow one tree from a single point and always attach the outside point that is cheapest to reach. Remembered distances only need updating when a point joins.',
  approaches: [
    { name: "Prim's minimum spanning tree", intuition: "Grow the tree from one point, always adding the closest point not yet connected.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: Object.entries(EXAMPLE_LABELS).map(([id, label]) => ({ label, input: JSON.stringify(edgeExamples[id]) })),
}

function PointPlot({ points, edges, u, inTree }) {
  const xs = points.map(p => p[0]); const ys = points.map(p => p[1])
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
  const pad = 24, size = 260
  const span = Math.max(1, maxX - minX, maxY - minY)
  const sx = p => pad + ((p[0] - minX) / span) * (size - 2 * pad)
  const sy = p => size - pad - ((p[1] - minY) / span) * (size - 2 * pad)
  return <svg viewBox={`0 0 ${size} ${size}`} width="100%" style={{ maxWidth: 300 }} role="img" aria-label="Points and tree edges">
    {edges.map(([a, b], k) => <line key={k} x1={sx(points[a])} y1={sy(points[a])} x2={sx(points[b])} y2={sy(points[b])} stroke="var(--success)" strokeWidth={3} />)}
    {points.map((p, k) => <g key={k}>
      <circle cx={sx(p)} cy={sy(p)} r={k === u ? 9 : 6} fill={inTree[k] ? 'var(--success)' : 'var(--surface2)'} stroke="var(--text)" strokeWidth={k === u ? 2.5 : 1} />
      <text x={sx(p) + 10} y={sy(p) - 8} fill="var(--text)" fontSize="12" fontFamily="monospace">{k}</text>
    </g>)}
  </svg>
}

const renderVisual = ({ run, step }) => {
  const { points } = run.input
  const { dist, inTree, edges, u, total } = step.snapshot
  return <>
    <PointPlot points={points} edges={edges} u={u} inTree={inTree} />
    <table aria-label="Points and distances to the tree" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead><tr><th>point</th><th>x, y</th><th>distance</th><th>in tree</th></tr></thead>
      <tbody>{points.map((p, k) => <tr key={k} data-index={k} style={{ background: k === u ? 'var(--surface2)' : 'transparent' }}>
        <td>{k}</td><td>{p[0]}, {p[1]}</td><td>{dist[k] === null ? '∞' : dist[k]}</td><td>{inTree[k] ? 'yes' : 'no'}</td>
      </tr>)}</tbody>
    </table>
    <p>Edges chosen: {edges.length ? edges.map(([a, b]) => `${a}-${b}`).join(', ') : 'none yet'}</p>
    <p>Tree weight so far: <strong>{total}</strong></p>
  </>
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ConnectPoints() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Greedy growth:</strong> the cheapest edge leaving a tree is always safe to add, so the tree grows one nearest point at a time.</p>
    <p><strong>Distances:</strong> each point remembers the shortest link to the tree; attaching a point can only shorten those links.</p>
    <p><strong>Edge notes:</strong> a single point costs nothing, two points cost their Manhattan distance, and collinear points form a chain of neighbouring links.</p>
  </>} />
}
