import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  phases: [
    { id: 'start', label: 'First column', description: 'Every valid column pattern can be the first column.' },
    { id: 'column', label: 'Next column', description: 'Each pattern sums the earlier patterns that differ from it in every row.' },
    { id: 'done', label: 'Complete', description: 'Sum the ways over all patterns of the last column.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid (JSON object with m rows and n columns)',
  url: 'https://leetcode.com/problems/painting-a-grid-with-three-different-colors/',
  complexity: 'O(n * p^2) time for p = 3 * 2^(m-1) column patterns. The visualization caps the grid at 3 rows and 6 columns.',
  question: "Count the ways to paint a grid with three colours so that no two adjacent cells share a colour.",
  approaches: [
    { name: "Column-pattern DP", intuition: "List the valid colourings of one column, then count transitions between compatible column patterns.", time: "O(cols * P^2)", space: "O(P)" },
  ],
  examples: [
    { label: 'One cell', input: '{"m":1,"n":1}' },
    { label: 'Three by three', input: '{"m":3,"n":3}' },
    { label: 'Single row, widest', input: '{"m":1,"n":6}' },
    { label: 'Two rows of four', input: '{"m":2,"n":4}' },
    { label: 'Largest grid: 3 by 6', input: '{"m":3,"n":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title="ways[column pattern] (patterns read top to bottom: R, G, B)" values={step.table}
      rowLabels={['ways']} columnLabels={run.labels} />
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ThreeColourGrid() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>No two neighbouring cells may share a colour. A column is a pattern of m colours with no vertical repeat.</p>
    <p>Two columns can follow each other only when every row differs, so the count for each pattern is the sum over the compatible patterns before it.</p>
  </>} />
}
