import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No subsequence yet.' },
    { id: 'row', label: 'Row', description: 'Fill the row for this position, one column per allowed change count.' },
    { id: 'done', label: 'Complete', description: 'Report the longest good subsequence.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (integers 1 to 4) and k (0 to 3)',
  url: 'https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/',
  complexity: 'O(n^2 * k) time and O(n * k) space. The visualization caps input at 10 entries.',
  question: "Find the longest good subsequence where at most a limited number of value changes are allowed between neighbours.",
  approaches: [
    { name: "Dynamic programming on changes used", intuition: "Each position can follow any earlier position, and the change count goes up only when the value differs.", time: "O(n^2 * k)", space: "O(n * k)" },
  ],
  examples: [
    { label: 'Six values, k one', input: '{"nums":[4,1,1,3,2,4],"k":1}' },
    { label: 'No changes', input: '{"nums":[1,2,3,4,1],"k":0}' },
    { label: "Single value, k zero", input: "{\"nums\": [2], \"k\": 0}" },
    { label: "Repeated value", input: "{\"nums\": [1, 1, 1, 1], \"k\": 3}" },
    { label: "Longest allowed, ten values", input: "{\"nums\": [4, 3, 2, 1, 4, 3, 2, 1, 4, 4], \"k\": 3}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index >= 0 ? step.index : -1} />
    <DPTable title="dp[i][c]: longest good subsequence ending at i with c changes"
      values={step.dp.map(row => row.map(v => (v === null ? '-' : v)))}
      rowLabels={step.dp.map((_, i) => `${i}:${run.input.nums[i]}`)}
      activeCell={step.index >= 0 ? { row: step.index, column: 0 } : null} />
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GoodSubsequenceI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A position with c changes so far can follow any earlier position: the same value keeps the change count, a different value uses one more change.</p>
  </>} />
}
