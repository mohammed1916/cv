import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty total.' },
    { id: 'extend', label: 'Extend', description: 'Grow the subarray by one element and add its min plus max.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array and limit (JSON object with nums and k)',
  url: 'https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/',
  complexity: 'O(n * k) time and O(1) space in this trace. The visualization caps n at 12.',
  question: "For subarrays of length up to k, add up the maximum and minimum values across all of them.",
  approaches: [
    { name: "Extend from each start", intuition: "From each start, extend up to k cells while tracking running min and max.", time: "O(n k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six mixed values, k three', input: '{"nums":[4,-3,9,0,-8,2],"k":3}' },
    { label: 'Negatives and a peak', input: '{"nums":[-20,-5,30],"k":2}' },
    { label: 'Single value', input: '{"nums":[5],"k":1}' },
    { label: 'Equal values tie', input: '{"nums":[3,3,3,3],"k":2}' },
    { label: 'Extremes, full window', input: '{"nums":[50,-50,50,-50,50,-50,50,-50,50,-50,50,-50],"k":6}' },
    { label: 'Long run: 12 values', input: '{"nums":[45,-9,-19,14,12,-35,-5,-42,9,-9,29,-23],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <>
      <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.end}
        roleAt={i => (step.start >= 0 && i >= step.start && i <= step.end ? 'window' : '')} />
      <output aria-label="Running total">{`Running total: ${step.total}`}</output>
    </>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinMaxSumSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Growing each subarray from its start keeps its minimum and maximum up to date with one comparison each.</p>
  </>} />
}
