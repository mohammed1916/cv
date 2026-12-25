import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import FrequencyCountTable from '../../components/shared/FrequencyCountTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best answer to -1.' },
    { id: 'window', label: 'Windows', description: 'Count which values each length-k window contains.' },
    { id: 'pick', label: 'Pick largest', description: 'Keep the largest value present in exactly one window.' },
    { id: 'done', label: 'Complete', description: 'Report the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and window length k (JSON)',
  url: 'https://leetcode.com/problems/find-the-largest-almost-missing-integer/',
  complexity: 'O(n * k) time with direct window scans. The visualization caps nums at 20 values.',
  question: "Find the largest value that appears in exactly one subarray window of a fixed length k.",
  approaches: [
    { name: "Count windows per value", intuition: "For each value, count the windows of length k that contain it.", time: "O(n k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Largest unique window', input: '{"nums":[3,9,2,1,7],"k":3}' },
    { label: 'Single window', input: '{"nums":[3,9,7,2,1,7],"k":4}' },
    { label: 'Single element', input: '{"nums":[4],"k":1}' },
    { label: 'Equal values keep k', input: '{"nums":[7,7,7,7],"k":2}' },
    { label: 'Largest values', input: '{"nums":[50,0,50,0,50],"k":3}' },
    { label: 'All zeros', input: '{"nums":[0,0,0],"k":1}' },
    { label: 'Long run: 20 values', input: '{"nums":[17,9,37,0,49,41,8,42,27,9,16,15,19,44,49,26,28,43,30,26],"k":10}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums, k } = run.input
    const start = step.index
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={start}
        roleAt={i => (start >= 0 && i >= start && i < start + k ? 'window' : '')} />
      <FrequencyCountTable title="Windows containing each value" entries={step.counts} active={step.key} />
      <output aria-label="Best so far">{`Best so far: ${step.best}. ${step.message ?? ''}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AlmostMissing() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A value is almost missing when exactly one length-k window contains it, so the windows are the thing to count.</p>
    <p>Each window counts a value once even if the value repeats inside it.</p>
  </>} />
}
