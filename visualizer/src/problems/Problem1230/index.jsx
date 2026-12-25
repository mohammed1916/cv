import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import CoinBarsView from './CoinBarsView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Zero heads is certain before any toss.' },
    { id: 'coin', label: 'Coin', description: 'Bring the next coin into the calculation.' },
    { id: 'update', label: 'Update', description: 'Rewrite the chance of one head count.' },
    { id: 'done', label: 'Result', description: 'Read the chance of the asked head count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with prob (heads chances) and target ({"prob":[0.25,0.75],"target":1})',
  url: 'https://leetcode.com/problems/toss-strange-coins/',
  complexity: 'O(n^2) time and O(n) space for n coins. The visualization caps the coins at 8; the official limit is 10.',
  question: "Find the probability that exactly a target number of heads appear when tossing coins with different biases.",
  approaches: [
    { name: "Coin-by-coin probability table", intuition: "Add one coin at a time and update the probability for each head count.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Biased trio', input: '{"prob":[0.25,0.75,0.5],"target":2}' },
    { label: 'Mostly tails', input: '{"prob":[0.9,0.1],"target":0}' },
    { label: 'Mixed odds', input: '{"prob":[0.3,0.6,0.8,0.2],"target":3}' },
    { label: 'Single fair coin', input: '{\"prob\":[0.5],\"target\":1}' },
    { label: 'Certain heads and tails', input: '{\"prob\":[1,0],\"target\":1}' },
    { label: 'Equal odds, middle count', input: '{\"prob\":[0.5,0.5,0.5,0.5],\"target\":2}' },
    { label: 'Long run: eight coins', input: '{\"prob\":[0.71,0.84,0.02,0.2,0.14,0.31,0.52,0.51],\"target\":4}' },
  ],
}

export default function TossStrangeCoins() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ run, step }) => <CoinBarsView run={run} step={step} />}
    renderReasoning={({ step }) => <p>{step.message}</p>} />
}
