import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'pascal', label: 'Pascal table', description: 'Fill the binomial table one entry at a time.' },
    { id: 'done', label: 'Complete', description: 'Read off C(n+k-1, 2k).' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Points and segments (JSON object with n points and k segments)',
  url: 'https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/',
  complexity: 'O((n + k) * k) time for the binomial table. The visualization caps n at 12 and k at 6.',
  question: "Count the ways to place k non-overlapping segments on n points along a line.",
  approaches: [
    { name: "Binomial table", intuition: "Count placements as choosing endpoints with Pascal's triangle.", time: "O((n + k) * k)", space: "O(n * k)" },
  ],
  examples: [
    { label: 'Three points', input: '{"n":3,"k":1}' },
    { label: 'Four points', input: '{"n":4,"k":2}' },
    { label: "Two points, one segment", input: "{\"n\":2,\"k\":1}" },
    { label: "Maximum segments for four points", input: "{\"n\":4,\"k\":3}" },
    { label: "Largest n and k", input: "{\"n\":12,\"k\":6}" },
    { label: "Long run: 12 points, 5 segments", input: "{\"n\":12,\"k\":5}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <DPTable title="Pascal’s triangle: C(i, j)" values={step.table}
      rowLabels={step.table.map((_, i) => i)} columnLabels={step.table[0].map((_, j) => j)}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NonOverlapping() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A set of k segments on n points is a choice of 2k endpoints with repetition allowed only where segments touch, which turns into C(n + k - 1, 2k).</p>
    <p>Pascal’s triangle gives the binomial coefficient without large factorials, and the table shows each step.</p>
  </>} />
}
