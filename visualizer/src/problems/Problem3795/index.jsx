import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'expand', label: 'Expand', description: 'Add the next value to the window.' },
    { id: 'shrink', label: 'Shrink', description: 'Record the window while its distinct sum is at least k, then shrink it.' },
    { id: 'done', label: 'Complete', description: 'Report the shortest qualifying window, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array and target (JSON object with nums and k)',
  url: 'https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/',
  complexity: 'O(n) time with a hash map of counts. The visualization caps n at 30.',
  question: "Find the shortest subarray whose distinct values add up to at least k.",
  approaches: [
    { name: "Sliding window with distinct counts", intuition: "Grow a window, counting each distinct value once, and shrink it while the distinct sum stays at least k.", time: "O(n)", space: "O(n)" },
    { name: "Check every subarray", intuition: "Compute each subarray's distinct sum directly.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five values, k two', input: '{"nums":[3,1,4,1,5],"k":2}' },
    { label: 'Single value, large k', input: '{"nums":[20],"k":60}' },
    { label: 'Single value', input: '{"nums":[4],"k":4}' },
    { label: 'Equal values never reach k', input: '{"nums":[3,3,3,3],"k":6}' },
    { label: 'Largest values, k at maximum', input: '{"nums":[20,19,18,20,17],"k":60}' },
    { label: 'Long run: 30 values', input: '{"nums":[6,17,17,15,5,13,18,6,7,19,13,4,3,12,14,19,14,19,1,10,12,4,10,20,9,18,16,9,19,1],"k":45}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    const roleAt = i => (step.right >= 0 && i >= step.left && i <= step.right ? 'window' : '')
    return <IndexedSequence label="Array" length={nums.length} valueAt={i => nums[i]} active={step.right >= 0 ? step.right : -1} roleAt={roleAt} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumSubarrayLengthDistinctSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The distinct sum grows as the window widens, so once it reaches k, moving the left end forward is the only way to find a shorter window.</p>
  </>} />
}
