import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Empty array', description: 'One way to build an empty array: largest value 0, cost 0.' },
    { id: 'cell', label: 'Fill cell', description: 'Count arrays of this length with this largest value and cost.' },
    { id: 'done', label: 'Complete', description: 'Add every largest value that reaches exactly k costs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, m and k (JSON)',
  url: 'https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/',
  complexity: 'O(n * m * m * k) time for the direct sum. The visualization caps n at 8 and m at 6.',
  question: "Count arrays whose search cost, the count of new maxima, is exactly k.",
  approaches: [
    { name: "Dynamic programming over maxima", intuition: "Track the number of maxima and the current maximum value for each position.", time: "O(n m^2 k)", space: "O(n m k)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":2,"m":2,"k":1}' },
    { label: 'Example 2', input: '{"n":2,"m":3,"k":2}' },
    { label: 'Smallest case', input: '{"n":1,"m":1,"k":0}' },
    { label: 'Every choice counted (k equals n)', input: '{"n":3,"m":1,"k":3}' },
    { label: 'Largest n and m', input: '{"n":8,"m":6,"k":8}' },
    { label: 'Long run: n 8, m 6', input: '{"n":8,"m":6,"k":8}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title={`Arrays of length ${step.length} by largest value (rows) and cost (columns)`} values={step.table}
      activeCell={step.row >= 0 ? { row: step.row, column: step.column } : null} />
    <output aria-label="Result">{step.total === null ? `Working with n = ${run.input.n}, m = ${run.input.m}, k = ${run.input.k}` : `Answer: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BuildArrayMaximumComparisons() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The search cost counts how often the running maximum grows. Tracking the largest value and the cost so far is enough to decide the next step.</p>
    <p>Appending a value no larger than the current maximum keeps the cost, which gives the factor j. Appending a larger value raises the cost by one.</p>
  </>} />
}
