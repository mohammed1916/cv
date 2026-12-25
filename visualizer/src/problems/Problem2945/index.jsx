import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Single pieces', description: 'Any prefix can be one piece.' },
    { id: 'extend', label: 'Extend', description: 'Add a piece after an earlier piece whose sum does not exceed it.' },
    { id: 'done', label: 'Complete', description: 'Report the most pieces.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of positive integers (JSON array, up to 8 entries)',
  url: 'https://leetcode.com/problems/find-maximum-non-decreasing-array-length/',
  complexity: 'O(n^3) time in this direct form and O(n^2) space for the table. The visualization caps input at 8 entries.',
  question: "Merge adjacent blocks of an array so the resulting block sums are non-decreasing, and find the maximum number of blocks.",
  approaches: [
    { name: "Interval DP over boundaries", intuition: "Track the number of ways to end a partition at each boundary with the last block sum, checking the non-decreasing rule.", time: "O(n^2)", space: "O(n^2)" },
    { name: "Monotonic queue with binary search", intuition: "Keep the best feasible previous boundary in a monotonic structure and binary search prefix sums.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six values up to six', input: '[4,6,2,6,5,1]' },
    { label: 'Merge the middle', input: '[4,3,2,6]' },
    { label: 'Single value', input: '[5]' },
    { label: 'Equal values', input: '[4,4,4]' },
    { label: 'Largest values', input: '[6,1,6,1,6,1,6,1]' },
    { label: 'Long run: 8 values', input: '[4,1,2,5,4,4,5,6]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
    <DPTable title="ways[i][j]: most pieces for the first i numbers whose last piece starts at j"
      values={step.ways.map(row => row.map(v => (v === null ? '-' : v)))}
      rowLabels={step.ways.map((_, i) => i)}
      activeCell={step.start !== null && step.end > 0 ? { row: step.end, column: step.start } : null} />
    <output aria-label="Status">{step.message}</output>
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

export default function NonDecreasingPieces() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Merging neighbours is the same as cutting the array into contiguous pieces and replacing each piece by its sum.</p>
    <p>The last piece must not have a smaller sum than the piece before it, so the table remembers where the last piece starts.</p>
  </>} />
}
