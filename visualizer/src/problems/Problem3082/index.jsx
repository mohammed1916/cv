import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty set', description: 'The empty set has sum 0 and no members.' },
    { id: 'item', label: 'Add a value', description: 'Each value either joins a set or does not, and sets are counted by sum and size.' },
    { id: 'done', label: 'Complete', description: 'Weight the sets that sum to k by the subsequences that contain them.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (JSON)',
  url: 'https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/',
  complexity: 'O(n * k * n) time and O(k * n) space. The visualization caps nums at 6 values.',
  question: "Find the sum of the power of all subsequences, where power counts subsequences that sum to k.",
  approaches: [
    { name: "Subset sum DP", intuition: "Count subsequences by sum with a DP over values, and combine the counts for each number of picked values.", time: "O(n\u00b7k)", space: "O(k)" },
    { name: "Enumerate subsets", intuition: "Enumerate every subset and count the ones that sum to k.", time: "O(2^n\u00b7n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four values, k six', input: '{"nums":[1,5,2,5],"k":6}' },
    { label: 'Example 2', input: '{"nums":[2,3,5],"k":5}' },
    { label: "Single value", input: "{\"nums\":[4],\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[2,2,2],\"k\":2}" },
    { label: "Largest values and k", input: "{\"nums\":[5,5,5,5,5,5],\"k\":10}" },
    { label: "Long run: six values", input: "{\"nums\":[3,4,1,3,1,5],\"k\":7}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title="Sets by sum (rows) and size (columns)" values={step.table} />
    <output aria-label="Result">{step.item === null ? `Sets built from ${run.input.nums.length} values` : `Added ${step.item}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SumOfPowerSubsequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A subsequence has power equal to the number of its own subsequences that sum to k. Counting those pairs from the other side gives each k-sum set T a weight of 2 to the power of the values outside T.</p>
    <p>The table counts the sets by sum and size, so the weight of each size is one multiplication.</p>
  </>} />
}
