import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No previous value yet.' },
    { id: 'check', label: 'Check', description: 'Find the room above the previous value.' },
    { id: 'subtract', label: 'Subtract prime', description: 'Take the largest prime that keeps the value above the previous one.' },
    { id: 'keep', label: 'Keep', description: 'Leave the value unchanged.' },
    { id: 'fail', label: 'Fail', description: 'The value cannot exceed its predecessor.' },
    { id: 'done', label: 'Result', description: 'Report whether the array can be made increasing.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers 1 to 50, JSON)',
  url: 'https://leetcode.com/problems/prime-subtraction-operation/',
  complexity: 'O(n * sqrt(V)) time, O(1) extra space. The visualization caps the array at 8 values.',
  question: "Given an array, you may subtract a prime from each element in increasing index order, keeping the array strictly increasing; decide whether this is possible.",
  approaches: [
    { name: "Greedy largest prime below the gap", intuition: "For each element, subtract the largest prime that keeps it greater than the previous value, then check the result.", time: "O(n * sqrt(V))", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,9,6,10]}' },
    { label: 'Example 3', input: '{"nums":[5,8,3]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[6,6,6]}' },
    { label: 'Extreme values', input: '{"nums":[50,1,50,1,50,1,50,1]}' },
    { label: 'Long run: eight values', input: '{"nums":[3,12,9,50,11,24,21,50]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i < run.input.nums.length && step.value !== null && i === step.index ? 'new value ' + step.value : '')} />
    <output aria-label="Previous value">{`Previous value: ${step.previous}${step.prime ? `, prime subtracted: ${step.prime}` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PrimeSubtractionOperation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Lowering a value as far as allowed leaves the most room for the values after it.</p>
    <p>The largest prime that keeps the value above its predecessor gives that lowest safe result, so the greedy choice is optimal.</p>
  </>} />
}
