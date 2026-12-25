import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Add up every number once to get the total.' },
    { id: 'scan', label: 'Scan', description: 'Compare the left sum and right sum at each index.' },
    { id: 'done', label: 'Complete', description: 'Every index has its absolute difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums: 1 to 12 integers from 1 to 20',
  url: 'https://leetcode.com/problems/left-and-right-sum-differences/',
  complexity: 'O(n) time and O(n) space. The visualization caps the array at 12 entries.',
  question: "For each index, compute the absolute difference between the sum of the values left of it and the sum right of it.",
  approaches: [
    { name: "Prefix and total sums", intuition: "Use a running left sum and subtract it from the total to get the right sum.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[10,4,8,3]}' },
    { label: 'Single', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5]}' },
    { label: 'Alternating largest values', input: '{"nums":[20,1,20,1,20,1,20,1,20,1,20,1]}' },
    { label: 'Long run: twelve values', input: '{"nums":[13,3,8,10,1,15,4,17,19,17,3,10]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => step.index < 0 ? '' : index < step.index ? 'left' : index > step.index ? 'right' : ''} />
    <output aria-label="Left sum">{`Left sum ${step.left ?? 0}, right sum ${step.right ?? 0}`}</output>
    <output aria-label="Answer so far">{`Answer so far: ${step.answer.length ? step.answer.join(', ') : '(empty)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LeftRightSumDifferences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The right sum at index i is the total minus the left sum minus nums[i], so one running total is enough.</p>
    <p>Each index moves the left sum forward once, which keeps the whole pass linear.</p>
  </>} />
}
