import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the top of the first column.' },
    { id: 'cell', label: 'Cell', description: 'Raise this cell until it is above the cell before it.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of increments.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid, a rectangle of integers from 0 to 9, for example {"grid":[[3,2],[1,3],[3,4],[0,1]]}',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/',
  complexity: 'O(m * n) time and O(1) extra space. The visualization caps the grid at 5 by 5.',
  question: "Find the fewest operations that make every column of a grid strictly increasing, where an operation increases a value by one.",
  approaches: [
    { name: "Greedy column by column", intuition: "Go down each column and raise each value just enough to exceed the one above it.", time: "O(m * n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[3,2],[1,3],[3,4],[0,1]]}' },
    { label: 'Example 2', input: '{"grid":[[3,2,1],[0,3,2]]}' },
    { label: 'Single cell', input: '{"grid":[[0]]}' },
    { label: 'Equal cells', input: '{"grid":[[5,5],[5,5]]}' },
    { label: 'Checker of extremes', input: '{"grid":[[0,9,0,9,0],[9,0,9,0,9],[0,9,0,9,0],[9,0,9,0,9],[0,9,0,9,0]]}' },
    { label: 'Long run: 5 by 5 grid', input: '{"grid":[[4,7,0,0,8],[5,2,4,1,8],[2,1,7,6,5],[2,6,2,8,5],[6,7,6,9,6]]}' },
  ],
}

const toCell = ([row, col]) => ({ row, col })

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid matrix={run.input.grid} label="Grid (values as given)"
      activeCell={step.cell ? toCell(step.cell) : null} />
    <output aria-label="Increments">{`Increments so far: ${step.total}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function StrictlyIncreasingColumns() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each column is independent, so the work goes top to bottom in each column.</p>
    <p>A cell that is not above the cell before it is raised to exactly one more than that cell, the smallest change that works.</p>
  </>} />
}
