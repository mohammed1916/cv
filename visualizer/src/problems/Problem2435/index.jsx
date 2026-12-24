import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Top-left', description: 'The top-left cell starts one path.' },
    { id: 'cell', label: 'Cell', description: 'Shift the remainder counts from the cells above and to the left by this cell.' },
    { id: 'done', label: 'Complete', description: 'Report the paths whose sum has remainder 0 at the bottom-right.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid and k (JSON object with grid of digits 0 to 9, up to 5 by 5, and k from 1 to 10)',
  url: 'https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/',
  complexity: 'O(m * n * k) time with one count per remainder. The visualization caps the grid at 5 by 5 and k at 10.',
  question: "Count the paths from the top left to the bottom right of a grid whose sums are divisible by k.",
  approaches: [
    { name: "DP over remainders", intuition: "Track how many paths reach each cell with each remainder mod k, and extend them with the next cell.", time: "O(m * n * k)", space: "O(m * n * k)" },
  ],
  examples: [
    { label: 'Three-by-three grid', input: '{"grid":[[7,2,4],[1,8,5],[3,6,9]],"k":4}' },
    { label: 'Single cell', input: '{"grid":[[0,0]],"k":5}' },
    { label: 'Smallest grid', input: '{"grid":[[9]],"k":1}' },
    { label: 'Equal values', input: '{"grid":[[4,4],[4,4]],"k":2}' },
    { label: 'Largest values', input: '{"grid":[[9,0,9,0,9],[0,9,0,9,0],[9,0,9,0,9],[0,9,0,9,0],[9,0,9,0,9]],"k":10}' },
    { label: 'Long run: 5 by 5 grid', input: '{"grid":[[3,7,0,8,0],[5,4,8,2,5],[0,3,3,4,9],[3,9,4,8,7],[7,1,9,3,8]],"k":8}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid matrix={run.grid} label="Grid" activeCell={{ row: step.row, col: step.col }} />
    <MatrixGrid matrix={step.table} label={`Paths to each cell with sum divisible by ${run.k} (· = not yet)`} activeCell={{ row: step.row, col: step.col }} />
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PathsDivisibleByK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the remainder of a sum mod k matters for divisibility, so each cell keeps one count per remainder instead of every path.</p>
    <p>A path into a cell comes from above or from the left, and adding the cell's value shifts every remainder the same way.</p>
  </>} />
}
