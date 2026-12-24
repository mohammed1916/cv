import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a total of zero.' },
    { id: 'add', label: 'Add', description: 'This index has k set bits, so its value joins the total.' },
    { id: 'skip', label: 'Skip', description: 'This index has a different number of set bits.' },
    { id: 'done', label: 'Complete', description: 'Report the sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k, for example {"nums":[5,10,1,5,2],"k":1}',
  url: 'https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/',
  complexity: 'O(n log n) time for counting bits, and O(1) extra space.',
  question: "Sum the values at indices whose binary representation has exactly k set bits.",
  approaches: [
    { name: "Count bits per index", intuition: "Count set bits of each index and add the value when the count matches.", time: "O(n log n)", space: "O(1)" },
    { name: "Bit counting by table", intuition: "Precompute the bit count for indices up to the array length to avoid repeated work.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six values, k of two', input: '{"nums":[8,3,12,3,6,1],"k":2}' },
    { label: 'Equal values, k of zero', input: '{"nums":[7,7,7,0],"k":0}' },
    { label: "Single value", input: "{\"nums\":[7],\"k\":0}" },
    { label: "Equal values", input: "{\"nums\":[5,5,5,5],\"k\":2}" },
    { label: "Largest values", input: "{\"nums\":[50,50,50,50,50,50,50,50,50,50,50,50],\"k\":4}" },
    { label: "Long run: 12 seeded values", input: "{\"nums\":[32,20,22,14,18,45,19,42,27,18,6,38],\"k\":3}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Values by index" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} roleAt={i => (i === step.index ? (step.phase === 'add' ? 'added' : 'skipped') : '')} />
    <output aria-label="Total">{`Total: ${step.total}${step.bits !== null ? ` · index ${step.index} has ${step.bits} set bits` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function SetBitIndexSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>The index is the position in the array, and its set-bit count is the number of 1 digits in its binary form.</p>
    <p>Each index is checked once, so the whole array is scanned in one pass.</p>
  </>} />
}
