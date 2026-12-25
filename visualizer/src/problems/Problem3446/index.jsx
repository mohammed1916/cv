import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the original matrix.' },
    { id: 'diagonal', label: 'Sort diagonal', description: 'Sort one diagonal in its direction and write it back.' },
    { id: 'done', label: 'Complete', description: 'Return the matrix with every diagonal sorted.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"grid": [[...], ...]} square matrix',
  url: 'https://leetcode.com/problems/sort-matrix-by-diagonals/',
  complexity: 'Each diagonal is sorted once, so the work is about n^2 log n. The visualization caps the matrix at 6 by 6.',
  question: "Sort each diagonal of a square matrix in a chosen direction.",
  approaches: [
    { name: "Sort each diagonal", intuition: "Collect each diagonal, sort it in the required direction, then write it back.", time: "O(n^2 log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[1,7,3],[9,8,2],[4,5,6]]}' },
    { label: 'Two by two', input: '{"grid":[[1,2],[3,4]]}' },
    { label: 'Single cell', input: '{"grid":[[4]]}' },
    { label: 'Equal values tie', input: '{"grid":[[5,5],[5,5]]}' },
    { label: 'Extreme values', input: '{"grid":[[0,20,0,20,0,20],[0,20,0,20,0,20],[0,20,0,20,0,20],[0,20,0,20,0,20],[0,20,0,20,0,20],[0,20,0,20,0,20]]}' },
    { label: 'Long run: 6 by 6', input: '{"grid":[[12,8,11,15,7,17],[15,4,13,12,17,17],[1,11,4,17,19,17],[14,4,0,1,18,2],[0,17,18,9,0,1],[18,3,4,6,3,16]]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <MatrixGrid matrix={step.matrix} label="Matrix" highlightedCells={step.cells.map(([row, col]) => ({ row, col }))} cellWidth={44} cellHeight={40} />
    <output aria-label="Diagonal">{step.diagonal === null ? 'All diagonals sorted' : `Diagonal ${step.diagonal}: ${step.message}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SortMatrixDiagonals() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The cells on one diagonal share the same row minus column, so each diagonal can be gathered, sorted, and written back on its own.</p>
    <p>On and below the main diagonal the values go largest first, and above it they go smallest first.</p>
  </>} />
}
