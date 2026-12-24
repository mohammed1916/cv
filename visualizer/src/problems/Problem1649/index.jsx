import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The sorted array starts empty with cost 0.' },
    { id: 'count', label: 'Count', description: 'Count the placed values smaller and larger than the incoming value.' },
    { id: 'insert', label: 'Insert', description: 'Pay the cheaper side, then place the value in sorted order.' },
    { id: 'done', label: 'Complete', description: 'Report the total cost modulo 1e9+7.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with instructions (integers 1-10)',
  url: 'https://leetcode.com/problems/create-sorted-array-through-instructions/',
  complexity: 'O(n^2) time for this scan. A Fenwick tree gives O(n log V). The visualization caps input at 30 instructions.',
  question: "Insert numbers one at a time into a sorted array, where each insertion costs the smaller of the counts below and above it.",
  approaches: [
    { name: "Direct count", intuition: "For each insertion, scan the array to count smaller and larger values.", time: "O(n^2)", space: "O(n)" },
    { name: "Fenwick tree", intuition: "Keep value counts in a Fenwick tree and query prefix counts.", time: "O(n log V)", space: "O(V)" },
  ],
  examples: [
    { label: 'Example A', input: '{"instructions":[1,5,6,2]}' },
    { label: 'Example B', input: '{"instructions":[1,3,3,3,2,4,2,1,2]}' },
    { label: 'One instruction', input: '{"instructions":[1]}' },
    { label: 'Repeated values', input: '{"instructions":[2,2,2,2]}' },
    { label: 'Extreme values, 30 steps', input: '{"instructions":[1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10,1,10]}' },
    { label: 'Long run: 30 values', input: '{"instructions":[9,4,10,8,5,10,10,3,8,2,5,7,2,3,8,6,10,6,9,4,5,6,1,4,1,5,7,4,4,5]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Sorted array so far" length={step.sorted.length} valueAt={i => step.sorted[i]}
      active={step.value === null ? -1 : step.sorted.indexOf(step.value)}
      roleAt={i => (step.value === null ? '' : step.sorted[i] < step.value ? 'less' : step.sorted[i] > step.value ? 'greater' : 'equal')} />
    <output aria-label="Running cost">{`Running cost: ${step.cost}${step.value !== null && step.less !== null ? ` (less ${step.less}, greater ${step.greater})` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CreateSortedArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each value can be inserted at a position that costs the number of smaller or larger values already present, whichever is fewer.</p>
  </>} />
}
