import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no best range and a total of 0.' },
    { id: 'range', label: 'Digit range', description: 'Find the largest digit minus the smallest digit.' },
    { id: 'reset', label: 'New maximum', description: 'A larger range replaces the total.' },
    { id: 'add', label: 'Tie', description: 'An equal range adds to the total.' },
    { id: 'skip', label: 'Skip', description: 'A smaller range changes nothing.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/',
  complexity: 'O(n log M) time and O(1) extra space, where M is the largest number. The visualization caps input at 12 numbers.',
  question: "Find each number's digit range, then add up the numbers that reach the largest range.",
  approaches: [
    { name: "Digit extremes, then sum", intuition: "Find each number's largest and smallest digit, and sum the numbers with the largest difference.", time: "O(n log M)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[5724,111,350]}' },
    { label: 'Example 2', input: '{"nums":[90,900]}' },
    { label: "Single number", input: '{"nums":[10]}' },
    { label: "Equal numbers", input: '{"nums":[1000,1000,1000]}' },
    { label: "Upper limit values", input: '{"nums":[100000,10,99999]}' },
    { label: "Long run: 12 numbers", input: '{"nums":[77933,46101,32794,6712,25279,657,73322,76116,21152,34176,53230,65966]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i < step.index ? 'seen' : '')} />
    <output aria-label="Running total">{`Best range ${step.best < 0 ? '(none)' : step.best}, total ${step.total}`}</output>
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SumMaximumDigitRange() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each number has a digit range, the largest digit minus the smallest. Only numbers that reach the largest range count.</p>
    <p>A new larger range restarts the total, and an equal range adds to it.</p>
  </>} />
}
