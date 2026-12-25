import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'First column', description: 'Every cell in the first column starts with zero moves.' },
    { id: 'cell', label: 'Cell', description: 'Look at the three cells to the left that hold a smaller value.' },
    { id: 'done', label: 'Complete', description: 'Report the most moves that reach any cell.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid (JSON object with grid rows of integers from 1 to 99, up to 6 by 6)',
  url: 'https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/',
  complexity: 'O(m * n) time with three neighbours per cell. The visualization caps the grid at 6 by 6.',
  question: "Given a grid, return the maximum number of moves starting from any cell in the first column, moving right and diagonally to strictly larger values.",
  approaches: [
    { name: "Dynamic programming from left", intuition: "Compute the longest path ending in each cell from the cells in the previous column.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Official', input: '{"grid":[[2,4,3,5],[5,4,9,3],[3,4,2,11],[10,9,13,15]]}' },
    { label: 'No move', input: '{"grid":[[3,2,4],[2,1,9],[1,1,7]]}' },
    { label: 'Single cell', input: '{"grid":[[4]]}' },
    { label: 'Single row', input: '{"grid":[[5,1,7]]}' },
    { label: 'Equal values', input: '{"grid":[[2,2],[2,2]]}' },
    { label: 'Largest grid: 6 by 6 (long run)', input: '{"grid":[[57,45,84,43,79,84],[5,17,57,59,27,53],[69,72,12,75,74,22],[18,44,84,91,23,90],[65,16,40,8,70,59],[14,88,13,24,18,28]]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <MatrixGrid matrix={run.grid} label="Grid" activeCell={{ row: step.row, col: step.col }} />
    <MatrixGrid matrix={step.table} label="Moves needed to reach each cell (· = not reached)" activeCell={{ row: step.row, col: step.col }} />
    <output aria-label="Status">{step.message}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxMoves() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A move goes one column right and up to one row up or down, and only to a strictly larger value.</p>
    <p>Sweeping left to right, each cell takes one more than the best reached neighbour on the left that holds a smaller value.</p>
  </>} />
}
