import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DigitWindowView from './DigitWindowView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const phases = [
  { id: 'start', label: 'Setup', description: 'No subarray has been counted yet.' },
  { id: 'begin', label: 'Start', description: 'Begin subarrays at this index.' },
  { id: 'extend', label: 'Extend', description: 'Add the next element to the window.' },
  { id: 'match', label: 'Match', description: 'The sum is positive and its digits match x.' },
  { id: 'miss', label: 'Miss', description: 'This window does not qualify.' },
  { id: 'done', label: 'Result', description: 'Report the count.' },
]

const definition = {
  number: '3972',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums (integers) and x (a digit from 0 to 9)',
  url: 'https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/',
  complexity: 'O(n^2) time and O(1) extra space in this trace, checking each subarray sum directly. The visualization caps nums at 12 entries with values from -9 to 9.',
  question: "Count the subarrays whose positive sum has the same first and last digit.",
  approaches: [
    { name: "Direct subarray sums", intuition: "Check each subarray's sum and compare its first and last digits.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Digit three', input: '{"nums":[1,2,3],"x":3}' },
    { label: 'Mixed signs', input: '{"nums":[3,-1,4,2],"x":4}' },
    { label: 'Cancelling pair', input: '{"nums":[-4,4],"x":4}' },
    { label: "Single entry", input: '{"nums":[7],"x":7}' },
    { label: "Equal entries", input: '{"nums":[3,3,3],"x":3}' },
    { label: "Extreme signed values", input: '{"nums":[-9,9,-9,9,-9,9,-9,9,-9,9,-9,9],"x":0}' },
    { label: "Long run: 12 entries", input: '{"nums":[5,1,0,4,2,1,-1,2,-7,5,9,6],"x":5}' },
  ],
}

const renderTrace = ({ run, step }) => <DigitWindowView run={run} step={step} />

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

export default function ValidSubarraysWithMatchingSumDigits() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Count: ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
