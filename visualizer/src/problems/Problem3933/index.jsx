import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3933,
  phases: [
    { id: 'start', label: 'Start', description: 'No cell has been checked yet.' },
    { id: 'local', label: 'Local maximum', description: 'No cell in this cell’s square is larger.' },
    { id: 'beaten', label: 'Beaten', description: 'A larger value sits inside this cell’s square.' },
    { id: 'done', label: 'Return', description: 'Report the number of local maximums.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"matrix": [[...]]}',
  url: 'https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/',
  complexity: 'O(n^2 * m^2) time in the worst case with the square scan, and O(1) extra space. The visualization caps the matrix at 7 by 7.',
  question: "Each non-zero cell acts as a centre with radius equal to its value; count cells that are local maxima within that square.",
  approaches: [
    { name: "Square scan per cell", intuition: "For each non-zero cell, scan the square of its radius and check that no cell holds a larger value.", time: "O(n^2 x m^2) worst case", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 2', input: '{"matrix":[[1,2],[3,4]]}' },
    { label: 'Example 3', input: '{"matrix":[[1,0,1],[0,1,0],[1,0,1]]}' },
    { label: 'One cell', input: '{"matrix":[[0]]}' },
    { label: 'Equal values', input: '{"matrix":[[2,2],[2,2]]}' },
    { label: 'Largest grid, all maximum', input: '{"matrix":[[6,6,6,6,6,6,6],[6,6,6,6,6,6,6],[6,6,6,6,6,6,6],[6,6,6,6,6,6,6],[6,6,6,6,6,6,6],[6,6,6,6,6,6,6],[6,6,6,6,6,6,6]]}' },
    { label: 'Long run: 7 by 7', input: '{"matrix":[[0,4,0,3,4,2,6],[2,5,4,1,3,4,2],[3,1,2,5,6,4,1],[6,2,4,1,2,0,3],[6,6,1,6,1,3,1],[2,1,1,5,3,4,6],[1,2,0,1,2,5,3]]}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <MatrixGrid label="Matrix" matrix={run.input.matrix} activeCell={step.cell} />
    <output aria-label="Step message">{`Count: ${step.count}. ${step.message}`}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function LargestLocalValuesII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>A cell's own value sets the size of its square, and the square's outer ring of corner cells is excluded.</p>
    <p>A cell is counted only if no cell in its square has a larger value, so one larger value anywhere in the square rules the cell out.</p>
  </>} />
}
