import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'check', label: 'Check', description: 'Look at each neighbouring pair in the window: each must rise by exactly one.' },
    { id: 'record', label: 'Record', description: 'Keep the largest value when the run holds, or -1 otherwise.' },
    { id: 'done', label: 'Complete', description: 'Report the power of every window.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (1 to 40 values from 1 to 50) and k, for example {"nums":[1,2,3,4,3,2,5],"k":3}',
  url: 'https://leetcode.com/problems/find-the-power-of-k-size-subarrays-i/',
  complexity: 'O(n * k) time by checking every window. The visualization caps nums at 40 values.',
  question: "For each window of k consecutive values, report its maximum if the values rise by exactly one each step, otherwise -1.",
  approaches: [
    { name: "Check every window", intuition: "For each window, test whether each value is one more than the previous one.", time: "O(n * k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Seven values, k five', input: '{"nums":[9,1,8,2,7,3,6],"k":5}' },
    { label: 'Five values, k two', input: '{"nums":[12,30,5,30,12],"k":2}' },
    { label: 'Single element', input: '{"nums":[7],"k":1}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4],"k":2}' },
    { label: 'Largest values, full window', input: '{"nums":[50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50],"k":40}' },
    { label: 'Long run: 40 generated values', input: '{"nums":[20,13,36,39,50,19,16,17,28,49,42,17,4,15,2,47,16,37,50,47,2,37,4,9,18,9,20,37,24,35,44,43,50,11,48,39,2,3,10,21],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.right}
      roleAt={index => (step.right >= 0 && step.left <= index && index <= step.right ? 'window' : '')} />
    <output aria-label="Powers">{`Window check: ${step.run === null ? 'done' : step.run ? 'run holds' : 'run breaks'}. Powers so far: [${step.results.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PowerOfKSubarraysI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A window has power equal to its maximum only when it is a run of consecutive integers in increasing order; otherwise the power is -1.</p>
    <p>For such a window the maximum is simply its last value, so checking each neighbouring pair is enough.</p>
  </>} />
}
