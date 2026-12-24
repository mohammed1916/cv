import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Sort the cells by value.' },
    { id: 'group', label: 'Group', description: 'Take every cell that shares the next value.' },
    { id: 'join', label: 'Join', description: 'Link rows and columns that must share a rank.' },
    { id: 'rank', label: 'Rank', description: 'Assign each group its rank.' },
    { id: 'done', label: 'Complete', description: 'Report the rank matrix.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Matrix of integers from -100 to 100 as JSON, e.g. {"matrix": [[1,2],[3,4]]}',
  url: 'https://leetcode.com/problems/rank-transform-of-a-matrix/',
  complexity: 'O(m * n log(m * n)) time for the sort plus near-linear union-find work per value group. The visualization caps the matrix at 5 by 5.',
  question: "Replace each matrix value with its rank, where equal values share a rank and ranks respect row and column order.",
  approaches: [
    { name: "Sort and union equal values", intuition: "Process values in increasing order and union cells that share a row or column, using union-find.", time: "O(mn log(mn))", space: "O(mn)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"matrix": [[1,2],[3,4]]}' },
    { label: 'Ties', input: '{"matrix": [[7,7],[7,7]]}' },
    { label: "Single negative cell", input: "{\"matrix\":[[-7]]}" },
    { label: "Equal values in rows and columns", input: "{\"matrix\":[[3,3],[3,3]]}" },
    { label: "Five by five, extremes", input: "{\"matrix\":[[-100,100,-100,100,-100],[100,-100,100,-100,100],[-100,100,-100,100,-100],[100,-100,100,-100,100],[-100,100,-100,100,-100]]}" },
    { label: "Long run: 5 by 5", input: "{\"matrix\":[[-19,82,-79,96,-19],[2,6,-29,26,2],[-29,-25,-28,66,100],[1,-90,82,-79,-2],[-61,97,78,4,2]]}" },
  ],
}

const toCell = ([row, col]) => ({ row, col })

const renderVisualStep = ({ step }) => (
    <>
      <MatrixGrid matrix={step.ranks} label="Ranks assigned so far (0 is not yet set)" highlightedCells={step.group.map(toCell)} />
      <output aria-label="Current step">{step.message}</output>
    </>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RankTransform() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => (
    <>
      <p>Cells in one row or column keep their order, so a cell must be ranked above every smaller cell that shares its row or column.</p>
      <p>Equal values that are linked through a shared row or column must share one rank, which is why they are joined before ranking.</p>
    </>
  )} />
}
