import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty difference grid.' },
    { id: 'mark', label: 'Mark', description: 'Each query marks its four corners.' },
    { id: 'sum', label: 'Sum', description: 'Prefix sums fill the grid row by row.' },
    { id: 'done', label: 'Complete', description: 'Report the final counts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and queries (JSON)',
  url: 'https://leetcode.com/problems/increment-submatrices-by-one/',
  complexity: 'O(n^2 + q) time and O(n^2) space. The visualization caps input at 8 by 8 with 8 queries.',
  question: "Each query adds one to every cell of a square submatrix; return the final grid.",
  approaches: [
    { name: "Difference array with prefix sums", intuition: "Mark the corners of each query in a difference grid, then accumulate it into the final values.", time: "O(n^2 + q)", space: "O(n^2)" },
    { name: "Apply each query directly", intuition: "Add one to every cell of each query's square.", time: "O(q * n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Full grid then a strip', input: '{"n":5,"queries":[[0,0,4,4],[1,2,3,3],[4,0,4,2]]}' },
    { label: 'Single cell', input: '{"n":1,"queries":[[0,0,0,0]]}' },
    { label: 'Repeated query', input: '{"n":2,"queries":[[0,0,1,1],[0,0,1,1]]}' },
    { label: 'Full grid and last cell', input: '{"n":8,"queries":[[0,0,7,7],[7,7,7,7]]}' },
    { label: 'Long run: eight queries on 8 by 8', input: '{"n":8,"queries":[[0,0,6,4],[3,4,7,6],[6,5,6,6],[4,0,6,5],[3,1,4,5],[5,4,6,7],[7,4,7,6],[5,6,5,6]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const grid = step.grid ?? Array.from({ length: run.input.n }, () => Array(run.input.n).fill(0))
    const [ar, ac] = step.cell ?? [-1, -1]
    return <table aria-label="Count grid" className="algorithm-grid">
      <tbody>{grid.map((row, r) => <tr key={r}>{row.map((value, c) => <td key={c} data-role={r === ar && c === ac ? 'active' : undefined} className={r === ar && c === ac ? 'is-active' : ''}>{value}</td>)}</tr>)}</tbody>
    </table>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function IncrementSubmatrices() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Adding one to a rectangle is the same as adding one at its corners of a two-dimensional difference grid.</p>
    <p>Two-dimensional prefix sums then recover the count for every cell in one pass.</p>
  </>} />
}
