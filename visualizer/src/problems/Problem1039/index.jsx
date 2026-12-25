import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Table', description: 'Sides cost nothing.' },
    { id: 'length', label: 'Length', description: 'Move to sub-polygons spanning one more step.' },
    { id: 'try', label: 'Try apex', description: 'Try each vertex as the apex on the base.' },
    { id: 'keep', label: 'Keep', description: 'Store the cheapest triangulation for this base.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum score for the whole polygon.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with values (vertex values in order, JSON)',
  url: 'https://leetcode.com/problems/minimum-score-triangulation-of-polygon/',
  complexity: 'O(n^3) time and O(n^2) space. The visualization caps the polygon at 8 vertices.',
  question: "Triangulate a convex polygon whose vertices carry values, minimising the total of the triangle products.",
  intuition: "We fill a table of shorter bases first and repeat, trying every apex, until the full polygon's cost is known.",
  approaches: [
    { name: "Interval DP over chords", intuition: "The edge between the first and last vertex belongs to one triangle with some middle vertex, which splits the polygon in two.", time: "O(n^3)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Triangle', input: '{"values":[1,2,3]}' },
    { label: 'Square', input: '{"values":[3,7,4,5]}' },
    { label: 'All ones, triangle', input: '{"values":[1,1,1]}' },
    { label: 'Largest values: eight vertices of 20', input: '{"values":[20,20,20,20,20,20,20,20]}' },
    { label: 'Alternating extremes', input: '{"values":[1,20,1,20,1,20,1,20]}' },
    { label: 'Long run: eight vertices', input: '{"values":[17,9,18,3,15,9,10,19]}' },
  ],
}

export default function MinimumScoreTriangulation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const n = run.input.values.length
    return <>
      <table aria-label="Best costs for each base">
        <thead><tr><th>i \ j</th>{Array.from({ length: n }, (_, j) => <th key={j}>{j}</th>)}</tr></thead>
        <tbody>{step.best.map((row, i) => <tr key={i}><th>{i}</th>{row.map((v, j) => {
          const current = step.cell && step.cell[0] === i && step.cell[1] === j
          return <td key={j} data-role={current ? 'active' : undefined} style={{ width: 44, textAlign: 'center', border: '1px solid var(--border)', color: 'var(--text)', background: current ? 'var(--primary)' : 'transparent', fontWeight: current ? 700 : 400 }}>{j > i ? v : ''}</td>
        })}</tr>)}</tbody>
      </table>
      <output aria-label="Current apex">{step.apex === -1 ? 'No apex in use' : `Apex ${step.apex} for base ${step.cell[0]}-${step.cell[1]}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>Every triangulation has a triangle sitting on the edge from the first vertex to the last. Its apex splits the polygon into two smaller polygons, which are solved first and stored in the table.</p>
    <p>The table fills from short bases to long ones, so each choice of apex reads answers that are already known.</p>
  </>} />
}
