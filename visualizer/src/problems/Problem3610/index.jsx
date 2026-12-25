import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import CoinRowView from './CoinRowView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3610',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Target integer (e.g. 27)',
  url: 'https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/',
  complexity: 'O(target × π(target)) time and O(target) space, where π(target) counts primes up to the target. The visualization caps the target at 60; the official numeric bounds are not verified here.',
  question: "Find the fewest prime numbers, counting repeats, that add up to a target.",
  approaches: [
    { name: "Unbounded DP over primes", intuition: "Use a coin-change style table where each prime is a coin and the value is the fewest primes needed.", time: "O(target * pi(target))", space: "O(target)" },
  ],
  examples: [
    { label: 'Three primes', input: '27' },
    { label: 'Small target', input: '4' },
    { label: 'Impossible', input: '1' },
    { label: 'Two', input: '2' },
    { label: 'Thirty', input: '30' },
    { label: 'Largest target', input: '60' },
    { label: 'Long run: target 59', input: '59' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <CoinRowView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3610Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderStateVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
