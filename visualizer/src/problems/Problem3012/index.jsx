import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'min', label: 'Smallest', description: 'Find the smallest value and how often it appears.' },
    { id: 'scan', label: 'Remainders', description: 'Check whether every value is a multiple of the smallest.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON list of positive integers)',
  url: 'https://leetcode.com/problems/minimize-length-of-array-using-operations/',
  complexity: 'O(n) time for n values, with one pass for the minimum and one for the remainder check. The visualization caps input at 8 values.',
  question: "Find the minimum length an array can be reduced to using pair operations on remainders.",
  approaches: [
    { name: "Smallest value and count", intuition: "If any value is not a multiple of the smallest value, the answer is one; otherwise the answer is half the count of the smallest value, rounded up.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,4,3,1]}' },
    { label: 'Equal minima', input: '{"nums":[5,5,5,10,5]}' },
    { label: 'Remainder', input: '{"nums":[2,3,4]}' },
    { label: "Single value", input: '{"nums":[1]}' },
    { label: "Largest values", input: '{"nums":[30,30]}' },
    { label: "Eight ones", input: '{"nums":[1,1,1,1,1,1,1,1]}' },
    { label: "Long run: 8 values", input: '{"nums":[22,22,24,5,9,27,28,15]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <p><strong>Smallest value:</strong> {step.smallest}</p>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <output aria-label="Result">{step.message}</output>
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

export default function MinimizeLengthUsingOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Taking x modulo the smallest value gives a remainder below the smallest value, and such a remainder lets the array shrink to one element.</p>
    <p>If every value is a multiple of the smallest, the modulo results are zero and cannot be reused, so the copies of the smallest value pair up and the count halves, rounded up.</p>
  </>} />
}
