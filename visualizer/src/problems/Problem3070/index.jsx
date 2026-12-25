import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare the prefix table and the count.' },
    { id: 'cell', label: 'Corner', description: 'Compute the rectangle from the top-left to this corner and compare it with k.' },
    { id: 'done', label: 'Complete', description: 'Report the count of qualifying corners.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid and k (JSON)',
  url: 'https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/',
  complexity: 'O(m * n) time and space. The visualization caps input at 6 by 6.',
  question: "Count submatrices that start at the top-left corner and whose sum is less than k.",
  approaches: [
    { name: "2D prefix sums", intuition: "Compute prefix sums over the grid and count the top-left submatrices with a sum below k.", time: "O(mn)", space: "O(mn)" },
    { name: "Brute force submatrices", intuition: "Sum each submatrix directly.", time: "O(m^2n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"grid":[[1,1],[1,1]],"k":2}' },
    { label: 'All zeros', input: '{"grid":[[0,0],[0,0]],"k":0}' },
    { label: 'Single cell', input: '{"grid":[[5]],"k":0}' },
    { label: 'Equal values', input: '{"grid":[[3,3],[3,3]],"k":3}' },
    { label: 'Largest values', input: '{"grid":[[9,9,9,9,9,9],[9,9,9,9,9,9],[9,9,9,9,9,9],[9,9,9,9,9,9],[9,9,9,9,9,9],[9,9,9,9,9,9]],"k":100}' },
    { label: 'Long run: 6 by 6 grid', input: '{"grid":[[9,2,9,2,5,0],[5,4,9,0,5,8],[9,2,9,8,3,0],[7,2,3,0,3,8],[9,2,3,0,9,4],[7,6,9,8,1,2]],"k":40}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid matrix={run.input.grid} label="Grid" activeCell={step.cell ? { row: step.cell[0], col: step.cell[1] } : null} cellWidth={44} cellHeight={40} />
    <MatrixGrid matrix={step.prefix} label="Prefix sums (rectangle from the top-left corner)" activeCell={step.cell ? { row: step.cell[0], col: step.cell[1] } : null} cellWidth={44} cellHeight={40} />
    <output aria-label="Count">{`Count so far: ${step.count} (k = ${run.input.k})`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TopLeftSubmatrices() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Any submatrix containing grid[0][0] starts at the top-left corner, so it is identified by its bottom-right corner. Its sum is that corner’s prefix sum, which is built from the three neighbouring prefixes.</p>
  </>} />
}
