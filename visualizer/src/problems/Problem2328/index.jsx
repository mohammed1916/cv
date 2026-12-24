import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare to count paths from every cell.' },
    { id: 'visit', label: 'Visit', description: 'Start a count at this cell and look at larger neighbours.' },
    { id: 'reuse', label: 'Memo hit', description: 'Reuse the path count already stored for this cell.' },
    { id: 'store', label: 'Store', description: 'Save how many paths start at this cell.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of increasing paths.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (1 to 5 rows and columns, values 1 to 9)',
  url: 'https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/',
  complexity: 'O(m * n) cells with memoization, each checking four neighbours. The visualization caps the grid at 5 by 5.',
  question: "Count strictly increasing paths in a grid, where each step moves to an adjacent cell with a larger value.",
  approaches: [
    { name: "DFS with memoization", intuition: "From each cell, count increasing paths through its neighbours and store each cell's result once.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Own: two by three grid', input: '{"grid":[[2,5,1],[4,3,9]]}' },
    { label: 'Column', input: '{"grid":[[1],[2]]}' },
    { label: 'One cell', input: '{"grid":[[5]]}' },
    { label: 'Equal neighbours are not increasing', input: '{"grid":[[2,2],[2,2]]}' },
    { label: 'Largest grid, 5 by 5', input: '{"grid":[[1,2,3,4,5],[6,7,8,9,1],[2,3,4,5,6],[7,8,9,1,2],[3,4,5,6,7]]}' },
    { label: 'Long run: 5 by 5 random grid', input: '{"grid":[[2,4,8,8,9],[3,8,4,8,3],[1,9,7,7,5],[6,3,7,5,1],[4,8,7,2,3]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const highlighted = step.memo.map(e => ({ row: e.row, col: e.col }))
    return <>
      <MatrixGrid label="Grid" matrix={run.input.grid} activeCell={step.cell} highlightedCells={highlighted} />
      <table aria-label="Memo table">
        <thead><tr><th>Cell</th><th>Paths starting here</th></tr></thead>
        <tbody>{step.memo.map(e => <tr key={`${e.row},${e.col}`}><td>({e.row}, {e.col})</td><td>{e.value}</td></tr>)}</tbody>
      </table>
      <output aria-label="Current step">{step.message}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function IncreasingPathsInGrid() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A path may only step to a neighbour with a strictly larger value, so the paths starting at a cell depend only on that cell.</p>
    <p>Each cell's count is stored once. Every cell is also a path by itself, which is why each count starts at one.</p>
  </>} />
}
