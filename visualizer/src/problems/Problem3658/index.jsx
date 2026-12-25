import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import SumShapesView from './SumShapesView'
import { buildTrace, parseInput, code, python, alternatives } from './algorithm'
import { template } from './templates'

const definition = {
  number: '3658',
  phases: [
    { id: 'start', label: 'Start', description: 'Both sums start at zero.' },
    { id: 'sum', label: 'Grow shapes', description: 'Each odd number adds an L-shaped layer to the square; each even number grows the rectangle.' },
    { id: 'euclid', label: 'Euclid', description: 'Replace (first, second) with (second, first mod second).' },
    { id: 'done', label: 'Complete', description: 'The second number reached 0; the first is the gcd.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (JSON)',
  url: 'https://leetcode.com/problems/gcd-of-odd-and-even-sums/',
  complexity: 'O(n) to build the sums by a loop, then a fixed 3 Euclid steps. The closed forms make it O(1), and the identity gcd = n removes all arithmetic.',
  question: 'Add up the first n odd numbers and the first n even numbers, then find the greatest common divisor of the two totals.',
  approaches: [
    { name: 'Build the sums, then Euclid', intuition: 'Add each odd and even number in a loop, then run Euclid on the two totals.', time: 'O(n)', space: 'O(1)' },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'n = 3', input: '{"n":3}' },
    { label: 'n = 6', input: '{"n":6}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Two', input: '{"n":2}' },
    { label: 'Largest n', input: '{"n":40}' },
    { label: 'Long run: n = 20', input: '{"n":20}' },
  ],
}

const renderVisualStep = ({ run, step }) => <SumShapesView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GcdOfOddAndEvenSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition}
    renderVisual={renderVisualStep}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>The square has n² cells and the rectangle n(n + 1): they share the factor n, and n and n + 1 are coprime, so the gcd is exactly n.</p>
    </>} />
}
