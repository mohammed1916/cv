import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'pascal', label: 'Binomial', description: 'Fill Pascal’s triangle to get C(n-1, k), the ways to choose the equal pairs.' },
    { id: 'power', label: 'Changing pairs', description: 'Multiply by m-1 for each neighbouring pair that must differ.' },
    { id: 'done', label: 'Complete', description: 'Multiply by the m choices for the first value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Parameters (JSON object with n, m, and k)',
  url: 'https://leetcode.com/problems/count-the-number-of-arrays-with-k-matching-adjacent-elements/',
  complexity: 'O(n * k + log n) time. The visualization caps n at 10 and m at 6.',
  question: "Count arrays of length n with values from 1 to m that have exactly k positions where adjacent values match.",
  approaches: [
    { name: "Dynamic programming table", intuition: "Fill a table over the number of positions and matches, using the count of ways for each prefix.", time: "O(n * k + log n)", space: "O(n * k)" },
  ],
  examples: [
    { label: 'Equal run', input: '{"n":3,"m":4,"k":2}' },
    { label: 'Two values', input: '{"n":3,"m":2,"k":0}' },
    { label: 'Single value', input: '{"n":1,"m":1,"k":0}' },
    { label: 'Largest limits', input: '{"n":10,"m":6,"k":9}' },
    { label: 'One value only', input: '{"n":5,"m":1,"k":2}' },
    { label: 'Long run: n 10, m 5', input: '{"n":10,"m":5,"k":4}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <DPTable title="Pascal’s triangle: C(i, j)" values={step.table}
      rowLabels={step.table.map((_, i) => i)} columnLabels={step.table[0].map((_, j) => j)}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
    <output aria-label="Status">{step.power === null ? step.message : `${step.message} Power so far: ${step.power}.`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MatchingArrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Choose which k of the n - 1 neighbouring pairs are equal: C(n-1, k) ways.</p>
    <p>The first value has m choices. Each pair that must differ has m - 1 choices, since it cannot repeat the value before it.</p>
  </>} />
}
