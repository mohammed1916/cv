import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Add up the whole array once.' },
    { id: 'scan', label: 'Splits', description: 'Compare the floored averages of the two sides of each split.' },
    { id: 'done', label: 'Complete', description: 'Report the index with the smallest difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums: 1 to 12 integers from 0 to 20',
  url: 'https://leetcode.com/problems/minimum-average-difference/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps nums at 12 entries.',
  question: "Find the index whose prefix average and suffix average differ by the smallest absolute amount.",
  approaches: [
    { name: "Running sums", intuition: "Keep running sums from the left and the total from the right, and compute both averages at each index.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: four values with zero', input: '{"nums":[7,0,12,4]}' },
    { label: 'Single', input: '{"nums":[0]}' },
    { label: 'All equal values', input: '{"nums":[7,7,7,7]}' },
    { label: 'All zeros', input: '{"nums":[0,0,0]}' },
    { label: 'Twelve maximum values', input: '{"nums":[20,0,20,0,20,0,20,0,20,0,20,0]}' },
    { label: 'Long run: 12 values', input: '{"nums":[13,1,20,9,11,16,0,13,10,6,5,14]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => index === step.bestIndex && step.best !== null ? 'best split' : index < step.index ? 'left' : index > step.index ? 'right' : ''} />
    <output aria-label="Averages">{step.leftAvg === null || step.leftAvg === undefined ? 'Averages appear once a split is checked' : `Left average ${step.leftAvg}, right average ${step.rightAvg}, difference ${step.diff}`}</output>
    <output aria-label="Best split">{step.best === null ? 'Best split: none yet' : `Best split: index ${step.bestIndex} with difference ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumAverageDifference() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each split is compared using a running left sum, and the right sum is the total minus the left sum, so no slice is ever rebuilt.</p>
    <p>Averages are rounded down, and an empty right side counts as 0. Ties keep the earlier index because only a strictly smaller difference replaces the best.</p>
  </>} />
}
