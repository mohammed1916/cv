import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'First row', description: 'The first row is the cost of starting each path.' },
    { id: 'cell', label: 'Cell', description: 'Add this cell to the smallest value above it outside its column.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest total in the last row.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Square grid (JSON object with a grid of integers from -9 to 9, up to 5 by 5)',
  url: 'https://leetcode.com/problems/minimum-falling-path-sum-ii/',
  complexity: 'O(n^3) time with the smallest value outside a column found by a scan. The visualization caps the grid at 5 by 5.',
  question: "Find the minimum sum of a falling path through a grid that never uses the same column in consecutive rows.",
  approaches: [
    { name: "Row DP keeping the best two", intuition: "Keep the smallest and second smallest totals of the previous row so each column can skip its own.", time: "O(n^3)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '{"grid":[[2,-1,4],[0,3,-2],[5,1,-3]]}' },
    { label: 'Same column', input: '{"grid":[[1,5],[1,9]]}' },
    { label: 'Single cell', input: '{"grid":[[-9]]}' },
    { label: 'Equal values', input: '{"grid":[[4,4],[4,4]]}' },
    { label: 'Largest grid', input: '{"grid":[[3,-2,7,0,1],[4,8,-5,2,6],[-1,9,0,-6,3],[2,-4,5,7,-8],[6,1,-3,4,0]]}' },
  ],
}

export default function MinimumFallingPathSum() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <MatrixGrid matrix={run.grid} label="Grid" activeCell={step.col >= 0 ? { row: step.row, col: step.col } : null} />
    <MatrixGrid matrix={step.table} label="Best total for each cell" activeCell={step.col >= 0 ? { row: step.row, col: step.col } : null} />
    <output aria-label="Status">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Each row chooses one cell, and consecutive rows must use different columns. For a cell, the best path above it is the smallest total in the row above, skipping its own column.</p>
    <p>The visualization fills one row at a time, so every cell shows the total of the best path that ends there.</p>
  </>} />
}
