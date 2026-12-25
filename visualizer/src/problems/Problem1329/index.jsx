import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Each diagonal is sorted independently.' },
    { id: 'diagonal', label: 'Sort diagonal', description: 'Sort one diagonal and write it back in place.' },
    { id: 'done', label: 'Complete', description: 'Every diagonal is sorted.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a mat of positive integers',
  url: 'https://leetcode.com/problems/sort-the-matrix-diagonally/',
  complexity: 'O(mn * min(m, n)) time with insertion sort on each diagonal. The visualization caps the matrix at 6 by 6.',
  question: "Sort every diagonal of a matrix in ascending order.",
  approaches: [
    { name: "Group by diagonal, then sort", intuition: "Cells on one diagonal share the same row minus column, so sort each group.", time: "O(mn log(min(m, n)))", space: "O(mn)" },
    { name: "Insertion sort per diagonal", intuition: "Insert each value into its diagonal in order.", time: "O(mn min(m, n))", space: "O(mn)" },
  ],
  examples: [
    { label: 'Three by three', input: '{"mat":[[4,2,7],[3,8,1],[9,5,6]]}' },
    { label: 'Single row', input: '{"mat":[[5,2,9]]}' },
    { label: "Single cell", input: "{\"mat\":[[9]]}" },
    { label: "Equal values", input: "{\"mat\":[[5,5],[5,5]]}" },
    { label: "Six by six, extremes alternate", input: "{\"mat\":[[1,100,1,100,1,100],[1,100,1,100,1,100],[1,100,1,100,1,100],[1,100,1,100,1,100],[1,100,1,100,1,100],[1,100,1,100,1,100]]}" },
    { label: "Long run: six by six random", input: "{\"mat\":[[23,89,69,51,55,68],[35,71,10,69,69,58],[62,54,14,32,56,27],[92,33,33,37,31,45],[44,21,49,4,79,92],[100,25,20,59,69,66]]}" },
  ],
}

export default function SortDiagonally() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ step }) => <>
    <MatrixGrid label="Matrix" matrix={step.mat} highlightedCells={step.cells.map(([row, col]) => ({ row, col }))} />
    <output aria-label="Diagonal status">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Cells on the same diagonal share the same row minus column. Sorting each diagonal separately never moves a value to another diagonal.</p>
    <p>Each diagonal starts in the top row or the left column, so the starts cover every diagonal exactly once.</p>
  </>} />
}
