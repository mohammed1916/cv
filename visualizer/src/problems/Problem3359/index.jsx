import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import SortedBlocksView from './SortedBlocksView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '3359',
  phases: [
    { id: 'start', label: 'Setup', description: 'Start the total at zero.' },
    { id: 'run', label: 'Row runs', description: 'Measure each row run from the left column.' },
    { id: 'count', label: 'Count', description: 'Count the blocks of rows with this width.' },
    { id: 'stop', label: 'Stop', description: 'A zero-width row ends this top row.' },
    { id: 'done', label: 'Result', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (rows of integers 0 to 9) and k',
  url: 'https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/',
  complexity: 'O(m * n^2) time for an n-row, m-column grid, and O(n) extra space per left column. Reading used here: rows of the submatrix must be non-increasing left to right, with no vertical sorting. The visualization caps the grid at 6 by 6 with values 0 to 9.',
  question: "Count the sorted submatrices whose maximum element is at most k.",
  approaches: [
    { name: "Column histograms with stacks", intuition: "For each left column, build row heights and count sorted submatrices with a monotone stack.", time: "O(m * n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three by three', input: '{"grid":[[3,2,1],[5,2,2],[1,1,4]],"k":3}' },
    { label: 'Ragged tops', input: '{"grid":[[9,8,7,2],[3,3,1,1],[2,4,2,0]],"k":3}' },
    { label: 'Single cell', input: '{"grid":[[4]],"k":4}' },
    { label: 'All values equal', input: '{"grid":[[5,5],[5,5]],"k":5}' },
    { label: 'Corners at both value limits', input: '{"grid":[[9,0],[0,9]],"k":0}' },
    { label: 'Long run: 6 by 6 grid', input: '{"grid":[[5,4,1,8,7,7],[0,0,5,7,4,2],[3,3,7,1,6,5],[7,5,5,9,8,8],[8,0,3,1,3,0],[1,1,3,7,6,4]],"k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <SortedBlocksView run={run} step={step} />


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SortedSubmatrices() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => (
        <>
          <p>For each left column, a row contributes a run of columns that stays at most k and non-increasing. A block of rows can use only the smallest run in it, so the block count is that minimum at each step.</p>
          <p>{step.phase === 'count' ? `This block adds ${step.smallest} submatrices.` : step.message}</p>
        </>
      )}
    />
  )
}
