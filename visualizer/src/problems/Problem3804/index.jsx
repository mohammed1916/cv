import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no centered subarrays.' },
    { id: 'extend', label: 'Extend', description: 'Grow the subarray to the right and test its sum.' },
    { id: 'done', label: 'Complete', description: 'Report the number of centered subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/number-of-centered-subarrays/',
  complexity: 'O(n^2) time with a set per start. The visualization caps n at 30.',
  question: "Count the subarrays whose sum equals one of the values inside them.",
  approaches: [
    { name: "Grow from each start", intuition: "Extend each subarray from every start while recording the values seen so far.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[-1,1,0]}' },
    { label: 'Example 2', input: '{"nums":[2,-3]}' },
    { label: 'One value', input: '{"nums":[0]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5]}' },
    { label: 'Extremes alternate', input: '{"nums":[-20,20,-20,20]}' },
    { label: 'Long run: 30 values', input: '{"nums":[18,19,-14,-18,-8,4,-7,3,-8,13,-8,2,-15,0,-14,14,-10,-17,-7,9,-9,7,-11,-4,9,-7,10,-5,5,-2]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    const roleAt = i => (step.span && i >= step.span[0] && i <= step.span[1] ? (step.centered ? 'centered' : 'window') : '')
    return <IndexedSequence label="Array" length={nums.length} valueAt={i => nums[i]} active={step.span ? step.span[1] : -1} roleAt={roleAt} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfCenteredSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A subarray is centered when its sum equals one of the values inside it, so the check is a set lookup as the subarray grows.</p>
  </>} />
}
