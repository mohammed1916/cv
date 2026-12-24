import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the sweep with no active operations.' },
    { id: 'check', label: 'Check', description: 'Remove operations that ended, then compare the value with the active count.' },
    { id: 'start-ops', label: 'Start', description: 'Start only the operations this position still needs.' },
    { id: 'fail', label: 'Fail', description: 'A position can no longer be fixed.' },
    { id: 'done', label: 'Complete', description: 'Every position reaches zero.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (JSON)',
  url: 'https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 12 values.',
  question: "Decide whether every element can be made zero by repeatedly applying operations that subtract 1 from a block of k consecutive values.",
  approaches: [
    { name: "Greedy left to right with difference tracking", intuition: "At each position, the required operations must start here; track how many still cover the position using a difference array.", time: "O(n)", space: "O(n)" },
    { name: "Sliding window count", intuition: "Keep a running count of active operations and drop those that have ended.", time: "O(n)", space: "O(k)" },
  ],
  examples: [
    { label: 'Zeros among five values', input: '{"nums":[5,0,1,5,1],"k":2}' },
    { label: 'Eight values, larger k', input: '{"nums":[0,7,7,3,10,0,6,2],"k":5}' },
    { label: 'Single value, k 1', input: '{"nums":[0],"k":1}' },
    { label: 'Equal values', input: '{"nums":[5,5,5,5],"k":2}' },
    { label: 'Boundary: k equals length 12', input: '{"nums":[10,0,10,0,10,0,10,0,10,0,10,0],"k":12}' },
    { label: 'Long run: 12 values', input: '{"nums":[7,9,7,4,10,5,10,6,3,4,9,10],"k":5}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => (i === step.index ? `covered by ${step.active}` : '')} active={step.index} />
    <output aria-label="Active operations">{`Operations covering this position: ${step.active}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ApplyOperationsZero() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>An operation can only lower positions, so a position must be lowered by exactly the operations that cover it.</p>
    <p>Starting operations as late as possible, at the first position that still needs them, is forced and never worse.</p>
  </>} />
}
