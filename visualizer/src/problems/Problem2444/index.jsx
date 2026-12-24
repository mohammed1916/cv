import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2444',
  phases: [
    { id: 'count', label: 'Count', description: 'Add the subarrays that end here and hold both bounds.' },
    { id: 'skip', label: 'Skip', description: 'Nothing ends here that holds both bounds yet.' },
    { id: 'done', label: 'Result', description: 'Return the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [3, 1, 3, 3, 2, 3], "minK": 1, "maxK": 3}',
  url: 'https://leetcode.com/problems/count-subarrays-with-fixed-bounds/',
  complexity: 'O(n) time and O(1) extra space. Three last-seen positions are enough.',
  question: "Count subarrays whose minimum equals minK and whose maximum equals maxK.",
  approaches: [
    { name: "Last-seen positions", intuition: "Track the last index of the minimum, the maximum and the out-of-bounds value, so each end index adds a count in constant time.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Min and max both present', input: '{"nums":[3,1,3,3,2,3],"minK":1,"maxK":3}' },
    { label: 'Equal bounds', input: '{"nums":[6,6,2,6],"minK":6,"maxK":6}' },
    { label: 'Blocked by values outside the range', input: '{"nums":[2,4,1,3,9,2,4],"minK":2,"maxK":4}' },
    { label: 'Bounds in reverse order', input: '{"nums":[7,3,5,3,7,3],"minK":3,"maxK":7}' },
    { label: 'Missing maximum', input: '{"nums":[1,3,2,3],"minK":1,"maxK":5}' },
    { label: 'Single value', input: '{"nums":[4],"minK":4,"maxK":4}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const nums = run.input.nums
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.r}
        roleAt={i => (i === step.lastMin ? 'min' : i === step.lastMax ? 'max' : step.l >= 0 && i === step.l ? 'l' : i === step.r ? 'r' : step.l >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
      <output aria-label="Count">{`count ${step.count}`}</output>
      <p role="status">{step.message}</p>
    </>
  }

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

export default function FixedBounds() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual} renderReasoning={() => <>
    <p>A subarray ending at r works when it contains minK, contains maxK, and has no value outside the range. Track the last position of each: the last out-of-range value (lastBad), the last minK, and the last maxK.</p>
    <p>The subarrays ending at r that start after lastBad and include both bounds number min(lastMin, lastMax) - lastBad.</p>
  </>} />
}
