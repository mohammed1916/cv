import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Find the total and start with an empty left side.' },
    { id: 'split', label: 'Split', description: 'Move one more value to the left and compare the sides.' },
    { id: 'done', label: 'Complete', description: 'Report the number of valid splits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a nums array',
  url: 'https://leetcode.com/problems/number-of-ways-to-split-array/',
  complexity: 'O(n) time and O(1) extra space with a running prefix sum. The visualization caps nums at 12 entries.',
  question: "Count the split positions where the sum of the left part is at least the sum of the right part.",
  approaches: [
    { name: "Prefix sums", intuition: "Compare the running left sum with the total minus the left sum at each split.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: five signed values', input: '{"nums":[-3,6,-9,2,5]}' },
    { label: 'Own: three values with a zero', input: '{"nums":[0,-4,11]}' },
    { label: 'Two values', input: '{"nums":[5,-5]}' },
    { label: 'All zeros', input: '{"nums":[0,0,0,0]}' },
    { label: 'Twelve extreme values', input: '{"nums":[100,-100,100,-100,100,-100,100,-100,100,-100,100,-100]}' },
    { label: 'Long run: 12 values', input: '{"nums":[-53,39,-99,-9,-14,-27,1,99,-29,-26,-57,25]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.index}
        roleAt={i => (step.index >= 0 && i <= step.index ? 'left' : 'right')} />
      <output aria-label="Split sums">{`Left ${step.left}, right ${step.right}, valid splits ${step.count}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SplitArray() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The left side is a running prefix sum. The right side is the total minus that prefix, so no second pass over the array is needed.</p>
    <p>A split is valid when the left sum is at least the right sum. The last index cannot be a split point because the right side would be empty.</p>
  </>} />
}
