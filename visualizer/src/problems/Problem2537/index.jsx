import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty window and no pairs.' },
    { id: 'extend', label: 'Extend', description: 'Add the right value and the pairs it forms.' },
    { id: 'shrink', label: 'Shrink', description: 'Drop left values while the window keeps at least k pairs.' },
    { id: 'count', label: 'Count', description: 'Every start up to the left end gives a good subarray.' },
    { id: 'done', label: 'Complete', description: 'Report the number of good subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums and k',
  url: 'https://leetcode.com/problems/count-the-number-of-good-subarrays/',
  complexity: 'O(n) time with a sliding window and a frequency map. The visualization caps input at 12 values.',
  question: "Count the subarrays that contain at least k pairs of equal values.",
  approaches: [
    { name: "Sliding window with counts", intuition: "Grow the window and count equal pairs from the frequencies, shrinking whenever the count reaches k.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: six values, k 5', input: '{"nums":[2,0,3,1,0,4],"k":5}' },
    { label: 'Six values, k two', input: '{"nums":[2,2,4,0,5,2],"k":2}' },
    { label: 'Single zero', input: '{"nums":[0],"k":1}' },
    { label: 'Equal values', input: '{"nums":[2,2,2],"k":3}' },
    { label: 'Largest values for 10 rounds', input: '{"nums":[5,5,5,5,5,5,5,5,5,5,5,5],"k":10}' },
    { label: 'Long run: 12 values, 10 rounds', input: '{"nums":[4,3,1,1,1,1,3,1,5,5,4,2],"k":10}' },
    { label: 'All zeros', input: '{"nums":[0,0,0],"k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.right}
      roleAt={i => (i >= step.left && i <= step.right ? 'window' : '')} />
    <output aria-label="Pairs">{`Window ${step.left} to ${step.right} has ${step.pairs} equal pairs. Total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GoodSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Removing a value from the left drops its equal pairs, so the left end moves only while at least k pairs remain.</p>
  </>} />
}
