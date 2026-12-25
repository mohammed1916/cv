import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Add up the whole array.' },
    { id: 'split', label: 'Split', description: 'Move the split one position right and test the difference.' },
    { id: 'done', label: 'Complete', description: 'Report the count of even-difference splits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums: 2 to 12 integers from 1 to 10',
  url: 'https://leetcode.com/problems/count-partitions-with-even-sum-difference/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps nums at 12 entries.',
  question: "Count the cut points in an array where the left and right sums differ by an even number.",
  approaches: [
    { name: "Prefix sums with parity", intuition: "The difference is even exactly when the total sum is even, so one running sum decides every cut.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[10,10,3,7,6]}' },
    { label: 'Example 2', input: '{"nums":[1,2,2]}' },
    { label: 'Smallest pair', input: '{"nums":[1,1]}' },
    { label: 'Equal values tie', input: '{"nums":[4,4,4,4,4]}' },
    { label: 'Extremes', input: '{"nums":[10,1,10,1,10,1,10,1,10,1,10,1]}' },
    { label: 'Long run: 12 values', input: '{"nums":[4,9,5,3,4,1,9,8,1,4,3,7]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => index <= step.index ? 'left' : 'right'} />
    <output aria-label="Sums">{`Left ${step.left}, right ${step.right}`}</output>
    <output aria-label="Count">{`Even-difference splits: ${step.count}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountPartitionsEvenDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The difference between the left and right sums is even exactly when the two sums have the same parity.</p>
    <p>Moving the split one position at a time keeps a running left sum, and the right sum is the total minus it.</p>
  </>} />
}
