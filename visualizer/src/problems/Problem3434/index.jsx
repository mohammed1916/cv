import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Count the copies of k already present.' },
    { id: 'try', label: 'Try a value', description: 'Find the block that helps one value most.' },
    { id: 'done', label: 'Result', description: 'Report the best frequency of k.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers from 1 to 9) and k (1 to 9)',
  url: 'https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/',
  complexity: 'O(n * d) time for n values with d distinct values. The visualization caps nums at 12 values.',
  question: "Add one fixed value to a subarray and find the largest number of equal elements you can reach.",
  approaches: [
    { name: "Gain per target value", intuition: "For each target value, track the best subarray where converting values to it gains the most.", time: "O(n d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Invented row', input: JSON.stringify({ nums: [4, 8, 4, 2, 7, 4], k: 4 }) },
    { label: 'Repeated k', input: JSON.stringify({ nums: [9, 3, 9, 6, 3, 3], k: 9 }) },
    { label: 'Single value', input: '{"nums":[5],"k":5}' },
    { label: 'Equal values tie', input: '{"nums":[4,4,4,4],"k":4}' },
    { label: 'Extremes, k nine', input: '{"nums":[9,1,9,1,9,1,9,1,9,1,9,1],"k":9}' },
    { label: 'Long run: 12 values', input: '{"nums":[4,8,9,6,4,6,2,5,2,8,6,3],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      roleAt={i => (step.at < 0 ? '' : i === step.at ? 'l' : i === step.end ? 'r' : i > step.at && i < step.end ? 'window' : '')} />
    <output aria-label="Frequency check">{`value ${step.value ?? '-'} lands on ${run.input.k}; block ${step.at >= 0 ? `${step.at}..${step.end}` : 'none'}; frequency ${step.count}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumFrequencyAfterSubarrayOperation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only one shift is allowed, so every element in the chosen block moves by the same amount. A value v in the block lands on k exactly when the shift is k minus v.</p>
    <p>Copies of v inside the block gain a match, while copies of k inside the block are pushed away. The best block maximises that difference.</p>
  </>} />
}
