import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no best placement.' },
    { id: 'top', label: 'Candidates', description: 'Keep the three largest cells of this row.' },
    { id: 'rows', label: 'Rows', description: 'Try every candidate column choice for one set of three rows.' },
    { id: 'done', label: 'Complete', description: 'Report the best placement found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid, a rectangle of integers from -9 to 9 with 3 to 6 rows and columns, for example {"grid":[[1,2,3],[4,5,6],[7,8,9]]}',
  url: 'https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/',
  complexity: 'O(m^3 * 27 + m * n log n) time with this candidate method. The visualization caps the board at 6 by 6.',
  question: "Place three rooks on a board so that no two share a row or column, maximising the sum of the chosen cell values, for larger boards.",
  approaches: [
    { name: "Candidate rows and columns", intuition: "Keep only the best few cells in each row and column as candidates, then combine three of them that do not conflict.", time: "O(m^3 * 27 + m * n log n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[-3,1,1,-3],[-3,1,-3,1],[-3,2,1,2]]}' },
    { label: 'Example 2', input: '{"grid":[[1,2,3],[4,5,6],[7,8,9]]}' },
    { label: 'Minimum values', input: '{"grid":[[-9,-9,-9],[-9,-9,-9],[-9,-9,-9]]}' },
    { label: 'Checker pattern', input: '{"grid":[[9,-9,9],[-9,9,-9],[9,-9,9]]}' },
    { label: 'Ties near zero', input: '{"grid":[[0,1,0],[1,0,1],[0,1,0]]}' },
    { label: 'Long run: generated 6x6 grid', input: '{"grid":[[0,-7,1,-9,-9,-2],[1,1,3,4,-2,-6],[-9,5,-9,-6,9,-4],[1,-6,2,5,3,-6],[-1,9,-1,2,9,-7],[0,-4,7,-5,7,-1]]}' },
  ],
}

const toCell = ([row, col]) => ({ row, col })

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <MatrixGrid matrix={run.input.grid} label="Board (candidates and best placement shown)" highlightedCells={step.cells.map(toCell)} />
    <output aria-label="Best sum">{`Best sum so far: ${step.best ?? 'none yet'}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function ThreeRooksCandidates() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Two other rooks can block at most two columns, so a row only needs its three largest cells as candidates.</p>
    <p>Any placement that uses a smaller cell in a row can be improved by one of that row's top three cells, so searching the candidates finds the same best sum.</p>
  </>} />
}
