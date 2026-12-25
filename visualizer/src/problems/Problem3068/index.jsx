import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the plain sum of the values.' },
    { id: 'gain', label: 'Flip', description: 'Flipping this value increases the sum.' },
    { id: 'skip', label: 'Keep', description: 'Flipping this value would not help.' },
    { id: 'parity', label: 'Parity', description: 'An odd number of flips needs one correction.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (2 to 10 values) and k from 1 to 10 (JSON). The tree is not needed.',
  url: 'https://leetcode.com/problems/find-the-maximum-sum-of-node-values/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 10 values.',
  question: "Find the largest total node value after XOR-ing node values with k and choosing pairs of edges.",
  approaches: [
    { name: "Sorted gains with parity", intuition: "Sort the gains from XOR-ing and pick them greedily while keeping the number of selected nodes even.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Zero among values', input: '{"nums":[6,0,6,1],"k":3}' },
    { label: 'Three values, k five', input: '{"nums":[11,7,2],"k":5}' },
    { label: 'Two zeros', input: '{"nums":[0,0],"k":1}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"k":5}' },
    { label: 'Largest values', input: '{"nums":[50,50,50,50,50,50,50,50,50,50],"k":10}' },
    { label: 'Long run: 10 values', input: '{"nums":[10,4,18,26,23,35,21,3,0,18],"k":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Node values" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      active={step.index} roleAt={i => (step.gains[i] > 0 ? `flip gives +${step.gains[i]}` : `keep (${step.gains[i]})`)} />
    <output aria-label="Sum so far">{`Flips so far: ${step.count}, sum ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxNodeValueSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two flips on adjacent nodes cancel k in one place and apply it in another, so the set of flipped nodes must have even size.</p>
    <p>Flip every value that gains from the change. If that set has odd size, the smallest gain in absolute value is the cheapest correction.</p>
  </>} />
}
