import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare an empty answer grid.' },
    { id: 'cell', label: 'Cell', description: 'Compare the distinct values on the two diagonals through this cell.' },
    { id: 'done', label: 'Complete', description: 'Every cell holds its gap.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a grid of integers',
  url: 'https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/',
  complexity: 'O(mn * min(m, n)) time from walking each diagonal. The visualization caps the grid at 6 by 6.',
  question: "Given a grid, compute for each cell the absolute difference between distinct values on its two diagonals.",
  approaches: [
    { name: "Walk each diagonal", intuition: "For each cell, count distinct values on the upper-left and lower-right diagonals.", time: "O(mn * min(m, n))", space: "O(min(m, n))" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[1,2,3],[3,1,5],[3,2,1]]}' },
    { label: 'Single cell', input: '{"grid":[[1]]}' },
    { label: 'Single row', input: '{"grid":[[4,9,2]]}' },
    { label: 'Single column', input: '{"grid":[[5],[1],[9]]}' },
    { label: 'Equal cells', input: '{"grid":[[3,3],[3,3]]}' },
    { label: 'Long run: 6 by 6 grid', input: '{"grid":[[27,16,45,40,43,40],[22,35,4,47,46,11],[19,4,13,4,49,30],[14,21,22,11,2,1],[11,40,31,18,5,22],[6,7,40,25,6,41]]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const above = step.above ? step.above.map(([row, col]) => ({ row, col })) : []
    const below = step.below ? step.below.map(([row, col]) => ({ row, col })) : []
    return <>
      <MatrixGrid label="Grid" matrix={run.input.grid} highlightedCells={[...above, ...below]}
        activeCell={step.cell ? { row: step.cell[0], col: step.cell[1] } : null} />
      <MatrixGrid label="Gap per cell" matrix={step.answer} tone="accent" showRowLabels={false} />
      <output aria-label="Cell status">{step.message}</output>
    </>
  }

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function DiagonalDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each cell looks at two diagonals: the cells above-left of it and the cells below-right. Only distinct values count, so repeats on a diagonal add nothing.</p>
    <p>The answer for each cell is the absolute difference between those two distinct counts.</p>
  </>} />
}
