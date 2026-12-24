import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import FrequencyCountTable from '../../components/shared/FrequencyCountTable'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2453',
  phases: [
    { id: 'setup', label: 'Setup', description: 'Start with no residue groups.' },
    { id: 'scan', label: 'Group', description: 'Place each target in the group for its remainder.' },
    { id: 'choose', label: 'Choose', description: 'Compare each group with the best so far.' },
    { id: 'done', label: 'Result', description: 'Return the smallest seed in the best group.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [4,9,2,11,6], "space": 3}',
  url: 'https://leetcode.com/problems/destroy-sequential-targets/',
  complexity: 'O(n) expected time with a hash map of remainders, for n targets. The visualization caps nums at 20 values.',
  question: "Pick a seed from the targets so that the most targets can be reached by adding a fixed space; return the smallest such seed.",
  approaches: [
    { name: "Group by remainder", intuition: "Targets reachable from one seed share its remainder modulo the space, so count remainders in a hash map and pick the largest group.", time: "O(n) expected", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,9,2,11,6],"space":3}' },
    { label: 'Example 2', input: '{"nums":[5,8,13],"space":4}' },
    { label: 'Single number', input: '{"nums":[7],"space":1}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"space":2}' },
    { label: 'Largest values', input: '{"nums":[50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1],"space":10}' },
    { label: 'Long run: 20 numbers', input: '{"nums":[40,1,10,16,12,13,39,21,31,4,37,38,11,15,35,36,24,24,12,30],"space":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
    roleAt={i => (step.r !== null && run.input.nums[i] % run.input.space === step.r ? 'group' : '')} />
  <FrequencyCountTable title="Targets per remainder" entries={step.counts} active={step.r} emptyText="No groups yet." />
  <output aria-label="Best seed">{step.phase === 'done' ? `Answer ${run.result}` : `space = ${run.input.space}`}</output>
  <p role="status">{step.message}</p>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DestroySequentialTargets() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two targets are destroyed by the same seed when they leave the same remainder modulo space. Each remainder is one group, and the seed that works for the largest group is the answer.</p>
    <p>Among tied groups, the smallest value in the group is the smallest seed, so each group only needs its minimum.</p>
  </>} />
}
