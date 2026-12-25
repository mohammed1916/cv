import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import PairView from './PairView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2169',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Two non-negative integers as JSON, e.g. [5,4]',
  url: 'https://leetcode.com/problems/count-operations-to-obtain-zero/',
  complexity: 'Each operation removes one copy of the smaller value, so the loop runs as many times as the Euclid-style subtraction chain. The visualization caps values at 60.',
  question: "Count how many subtract operations it takes to reduce two numbers to zero, where each step subtracts the smaller number from the larger.",
  approaches: [
    { name: "Simulation", intuition: "Repeat the subtraction step and count each one until one value is zero.", time: "O(answer)", space: "O(1)" },
    { name: "Division shortcut", intuition: "Replace the repeated subtraction with one division to skip the repeated steps at once.", time: "O(log min)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '[5,4]' },
    { label: 'Small pair', input: '[2,3]' },
    { label: 'Equal', input: '[10,10]' },
    { label: 'Both zero', input: '[0,0]' },
    { label: 'Equal values', input: '[7,7]' },
    { label: 'Largest values', input: '[60,1]' },
    { label: 'Largest pair, reversed', input: '[1,60]' },
  ],
}

const renderVisual = ({ run, step }) => <PairView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2169Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} A run of identical subtractions is collapsed into one division step using the quotient, as in the Euclidean algorithm.</p>}
    />
  )
}
