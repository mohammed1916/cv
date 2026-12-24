import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Top-left', description: 'The top-left cell starts both the largest and smallest products.' },
    { id: 'cell', label: 'Cell', description: 'Multiply the cell by the largest and smallest products reaching it from above or from the left.' },
    { id: 'done', label: 'Complete', description: 'Report the largest product at the bottom-right cell, or -1 if it is negative.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid (JSON object with grid rows of integers from -4 to 4)',
  url: 'https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/',
  complexity: 'O(m * n) time with two products per cell. The visualization caps the grid at 6 by 6.',
  question: "Find the maximum non-negative product along a path from the top-left to the bottom-right of a grid.",
  approaches: [
    { name: "Max and min product DP", intuition: "Track both the largest and smallest product that reach each cell, since a negative can flip the sign.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Two negatives', input: '{"grid":[[1,-2,1],[1,-2,1],[3,-4,1]]}' },
    { label: 'Always negative', input: '{"grid":[[-1,-2,-3],[-2,-3,-3],[-3,-3,-2]]}' },
    { label: "Single negative cell", input: "{\"grid\":[[-3]]}" },
    { label: "Zero cells", input: "{\"grid\":[[0,-1],[-2,0]]}" },
    { label: "Equal cells", input: "{\"grid\":[[1,1],[1,1]]}" },
    { label: "Six by six, all minus four", input: "{\"grid\":[[-4,-4,-4,-4,-4,-4],[-4,-4,-4,-4,-4,-4],[-4,-4,-4,-4,-4,-4],[-4,-4,-4,-4,-4,-4],[-4,-4,-4,-4,-4,-4],[-4,-4,-4,-4,-4,-4]]}" },
    { label: "Long run: 6 by 6 mixed signs", input: "{\"grid\":[[4,3,3,4,4,0],[-4,-2,2,2,-1,-1],[2,3,3,4,0,1],[-2,1,2,3,2,-3],[0,4,3,-3,1,-3],[-4,1,3,-2,-1,0]]}" },
  ],
}

const show = table => table.map(row => row.map(v => (v === null ? '·' : v)))

const renderVisualStep = ({ run, step }) => {
    const active = { row: step.row, col: step.col }
    return <>
      <MatrixGrid matrix={run.grid} label="Grid" activeCell={active} />
      <MatrixGrid matrix={show(step.big)} label="Largest product reaching each cell (· = not yet)" activeCell={active} />
      <MatrixGrid matrix={show(step.small)} label="Smallest product reaching each cell (· = not yet)" activeCell={active} />
      <output aria-label="Status">{step.message}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxNonNegativeProduct() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Multiplying by a negative value swaps the roles of the largest and smallest products, so each cell keeps both.</p>
    <p>A product can end up non-negative from two negatives, so the smallest product is needed, not only the largest.</p>
  </>} />
}
