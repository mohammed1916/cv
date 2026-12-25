import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty run.' },
    { id: 'scan', label: 'Scan', description: 'Extend the run when the value is exactly one more than the value before, or restart it.' },
    { id: 'record', label: 'Record', description: 'Once a window is full, its power is the last value if the run is at least k.' },
    { id: 'done', label: 'Complete', description: 'Report the power of every window.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (1 to 40 values from 1 to 50) and k, for example {"nums":[1,2,3,4,3,2,5],"k":3}',
  url: 'https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/',
  complexity: 'O(n) time with one run counter. The visualization caps nums at 40 values.',
  question: "For each window of k consecutive values, report its maximum if the values rise by exactly one each step, otherwise -1, for large arrays.",
  approaches: [
    { name: "Run length counter", intuition: "Track how long the current run of consecutive increasing values is; a window is good when its run reaches k.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six values, k three', input: '{"nums":[6,2,20,11,11,3],"k":3}' },
    { label: 'Eight ones, k eight', input: '{"nums":[1,1,1,1,1,1,1,1],"k":8}' },
    { label: 'Single element', input: '{"nums":[9],"k":1}' },
    { label: 'Two values', input: '{"nums":[1,50],"k":2}' },
    { label: 'Alternating window', input: '{"nums":[50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1],"k":20}' },
    { label: 'Long run: 40 generated values', input: '{"nums":[15,32,45,46,3,40,9,10,21,36,33,42,23,34,21,40,45,10,25,46,33,40,1,26,11,14,27,32,35,48,23,26,21,42,7,18,35,18,7,30],"k":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.at}
      roleAt={index => (step.run > 0 && step.at >= 0 && index <= step.at && index > step.at - step.run ? 'run' : '')} />
    <output aria-label="Run state">{`Current run length: ${step.run}, need ${run.input.k}. Powers so far: [${step.results.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PowerOfKSubarraysII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A window is a run only when every step rises by exactly one, so the run that ends at each position is enough to decide every window that ends there.</p>
    <p>One pass keeps the current run length, so the work per position is constant instead of checking each window again.</p>
  </>} />
}
