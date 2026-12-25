import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No subsequence yet.' },
    { id: 'value', label: 'Value', description: 'Compute the best chains ending at this number, then store them under its value.' },
    { id: 'done', label: 'Complete', description: 'Report the longest good subsequence.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (integers 1 to 4) and k (0 to 3)',
  url: 'https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/',
  complexity: 'O(n * k * V) time for V distinct values here, and O(V * k) space. The visualization caps input at 12 entries.',
  question: "Find the longest good subsequence with at most a limited number of value changes, for larger inputs.",
  approaches: [
    { name: "Best chain per value", intuition: "Group chains by value, so a new number only needs the best chain of its own value and of other values with one fewer change.", time: "O(n * k * V)", space: "O(V * k)" },
  ],
  examples: [
    { label: 'Five values, k two', input: '{"nums":[3,3,1,4,2],"k":2}' },
    { label: 'No changes', input: '{"nums":[1,2,3,4,1],"k":0}' },
    { label: "Single value", input: "{\"nums\": [3], \"k\": 1}" },
    { label: "Each value once, k zero", input: "{\"nums\": [1, 2, 3, 4], \"k\": 0}" },
    { label: "Long run: 12 values", input: "{\"nums\": [4, 1, 2, 3, 4, 1, 1, 2, 3, 4, 2, 2], \"k\": 2}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i < step.index ? 'seen' : '')} />
    <p aria-label="Row">{step.row ? `Chains ending at ${step.value} by change count: ${step.row.map(v => v ?? '-').join(', ')}` : 'No chains yet'}</p>
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GoodSubsequenceII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Instead of checking every earlier position, the chains are grouped by value. A new number only needs the best chain of its own value, and the best chain of any other value with one fewer change.</p>
  </>} />
}
