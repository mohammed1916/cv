import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Compare the total with 2k.' },
    { id: 'item', label: 'Add number', description: 'Each number updates how many subsets reach each sum.' },
    { id: 'done', label: 'Complete', description: 'Count the sums that leave both groups at least k.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: nums (1-5 each) and k',
  url: 'https://leetcode.com/problems/number-of-great-partitions/',
  complexity: 'O(n * total) time and O(total) space. The visualization caps input at 10 numbers.',
  question: "Count the ways to split an array into two groups whose sums are both at least k, modulo a prime.",
  approaches: [
    { name: "Knapsack over sums", intuition: "Count ways to reach each subset sum, then combine sums that leave both groups large enough.", time: "O(n * total)", space: "O(total)" },
  ],
  examples: [
    { label: 'Repeats with k four', input: '{"nums":[6,1,9,3,3],"k":4}' },
    { label: 'Too small', input: '{"nums":[3,3,3],"k":4}' },
    { label: 'Single number', input: '{"nums":[1],"k":1}' },
    { label: 'Equal values', input: '{"nums":[5,5],"k":5}' },
    { label: 'Largest array, large k', input: '{"nums":[10,10,10,10,10,10,10,10,10,10],"k":12}' },
    { label: 'Long run: 10 numbers', input: '{"nums":[3,10,1,2,10,7,5,5,2,2],"k":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Subsets by sum" length={run.input.nums.reduce((a, b) => a + b, 0) + 1} valueAt={i => (step.ways[i] ?? 0)}
      active={step.answer === null && step.ways.length ? -1 : -1} roleAt={i => (i >= run.input.k && i <= step.total - run.input.k ? 'counted' : '')} />
    <output aria-label="Answer">{step.answer === null ? `Items added: ${step.item === null ? 0 : step.item + 1}` : `Answer: ${step.answer}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GreatPartitions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Choosing a subset A fixes its complement B, so the ordered partitions correspond to subsets whose sum s satisfies k &lt;= s and total - s &gt;= k.</p>
  </>} />
}
