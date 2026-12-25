import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare the row and column flip counts.' },
    { id: 'row', label: 'Row pairs', description: 'Compare mirror cells along each row.' },
    { id: 'column', label: 'Column pairs', description: 'Compare mirror cells down each column.' },
    { id: 'done', label: 'Choose', description: 'Take the cheaper of the two directions.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a 0/1 grid',
  url: 'https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/',
  complexity: 'O(mn) time and O(1) extra space. The visualization caps the grid at 6 by 6.',
  question: "Find the fewest cell flips that make a binary grid palindromic by rows or by columns.",
  approaches: [
    { name: "Count mismatched mirror pairs", intuition: "Each mismatched mirror pair in a row costs one flip, and the same count down the columns gives the other cost.", time: "O(m * n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[1,0,0],[0,0,0],[0,0,1]]}' },
    { label: 'Example 2', input: '{"grid":[[0,1],[0,1],[0,0]]}' },
    { label: 'One empty cell', input: '{"grid":[[0]]}' },
    { label: 'One filled cell', input: '{"grid":[[1]]}' },
    { label: 'Full 6 by 6 grid', input: '{"grid":[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]]}' },
    { label: 'Long run: 6 by 6 grid', input: '{"grid":[[1,0,1,0,1,1],[1,0,0,0,1,0],[1,1,0,1,1,0],[1,1,1,0,0,0],[0,0,0,1,1,0],[0,1,1,1,0,0]]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
  const pair = step.pair ? step.pair.map(([row, col]) => ({ row, col })) : []
  return <>
    <MatrixGrid label="Binary grid" matrix={run.input.grid} highlightedCells={pair} />
    <output aria-label="Flip totals">{`Row flips: ${step.rowFlips}, column flips: ${step.colFlips}`}</output>
  </>
}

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

export default function MinFlipsPalindromic() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>A row is a palindrome when each cell matches its mirror across the middle. Each mismatched pair costs one flip, so the row cost is the number of mismatched pairs in all rows.</p>
    <p>The same count run down the columns gives the column cost, and the answer is the smaller of the two.</p>
  </>} />
}
