import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the top-left cell.' },
    { id: 'check', label: 'Check cells', description: 'Compare each cell with the cell below and the cell to its right.' },
    { id: 'fail', label: 'Violation', description: 'A cell breaks a rule, so the answer is false.' },
    { id: 'done', label: 'Complete', description: 'Every cell passes both checks.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a grid of digits',
  url: 'https://leetcode.com/problems/check-if-grid-satisfies-conditions/',
  complexity: 'O(mn) time and O(1) extra space. The visualization caps the grid at 6 by 6.',
  question: "Check whether a grid satisfies two rules: each cell equals the cell below it, and each cell differs from the cell to its right.",
  approaches: [
    { name: "Single scan with early stop", intuition: "Compare each cell with its neighbours below and to the right, and stop at the first broken rule.", time: "O(mn)", space: "O(1)" },
  ],
  examples: [
    { label: 'Satisfies', input: '{"grid":[[1,0,2],[1,0,2],[1,0,2]]}' },
    { label: 'Fails below', input: '{"grid":[[1,1,1],[0,0,0],[0,0,0]]}' },
    { label: "Single cell", input: "{\"grid\":[[4]]}" },
    { label: "Top row breaks at once", input: "{\"grid\":[[1,2],[3,4]]}" },
    { label: "Largest grid, 6 by 6", input: "{\"grid\":[[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid label="Grid" matrix={run.input.grid} activeCell={step.cell ? { row: step.cell[0], col: step.cell[1] } : null}
      foundCell={step.ok === false && step.cell ? { row: step.cell[0], col: step.cell[1] } : null} />
    <output aria-label="Check status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CheckGridConditions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each cell is compared with the cell directly below it, which must be equal, and with the cell directly to its right, which must be different.</p>
    <p>The first cell that breaks a rule settles the answer, so the scan stops there.</p>
  </>} />
}
