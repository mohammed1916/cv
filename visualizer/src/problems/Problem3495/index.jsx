import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'range', label: 'Range', description: 'Take the next query range.' },
    { id: 'digits', label: 'Digits', description: 'Count the base-4 digits of each value in the range.' },
    { id: 'bound', label: 'Bound', description: 'Combine the total with the smallest value’s own count.' },
    { id: 'done', label: 'Result', description: 'Sum the per-range answers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a ranges list of [l, r] pairs',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/',
  complexity: 'O(sum of range lengths * log4(max value)) time for this visualizer, with O(1) extra space per range.',
  question: "Find the fewest operations to make every value in a set of ranges zero, where each operation divides a value by four.",
  approaches: [
    { name: "Digit counts per range", intuition: "Count the base-4 digits in each range and take the larger of the two bounds.", time: "O(sum of lengths * log)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"ranges":[[3,7],[10,12]]}' },
    { label: 'Single range', input: '{"ranges":[[1,5]]}' },
    { label: 'Single point range', input: '{"ranges":[[7,7]]}' },
    { label: 'Equal ranges tie', input: '{"ranges":[[3,9],[3,9],[3,9]]}' },
    { label: 'Full and edge ranges', input: '{"ranges":[[1,60],[60,60],[1,1]]}' },
    { label: 'Disjoint ranges', input: '{"ranges":[[1,5],[10,12],[20,20]]}' },
    { label: 'Long run: 6 ranges', input: '{"ranges":[[51,57],[33,58],[41,49],[14,24],[30,51],[2,44]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values in this range" length={Math.max(1, step.r - step.l + 1)} valueAt={i => step.l + i}
      active={step.x >= 0 ? step.x - step.l : -1} roleAt={i => (step.l + i === step.l ? 'low' : '')} />
    <output aria-label="Range state">{step.ops !== null
      ? `Range [${step.l}, ${step.r}]: total digits ${step.total}, operations ${step.ops}`
      : step.x >= 0 ? `digits4(${step.x}) = running total ${step.total}` : `Answer so far ${step.answer}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumOperationsToMakeArrayElementsZero() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each value is shrunk by repeated division by four, so it has a fixed number of base-4 digits. An operation can remove two of those steps at once.</p>
    <p>The smallest value in the range can never be paired more cheaply than its own count, so the range answer is the larger of that count and half the total, rounded up.</p>
  </>} />
}
