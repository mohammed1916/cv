import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/coin-change-2.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CoinChange2Scene from './CoinChange2Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '518',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Amount and coins (JSON object, e.g. {"amount":24,"coins":[2,3,7]})',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ amount: example.amount, coins: example.coins }) })),
  intuition: 'Build the count one denomination at a time. Each amount gains the ways that end with the new coin, so every multiset is counted once.',
  complexity: 'Time is O(n × amount) for n coins. Space is O(amount) for the table.',
  question: 'Given coin denominations and an amount, count the distinct combinations of coins that add up to the amount. Each denomination may be used any number of times, and the order of coins does not matter.',
  approaches: [
    { name: 'Coin-by-coin table', intuition: 'Process one denomination at a time. Each amount a gains the ways dp[a - coin] that end with that coin, which counts each multiset once.', time: 'O(n × amount)', space: 'O(amount)' },
    { name: 'Recursion over coin index with memoisation', intuition: 'At each coin, skip it or use it once more. Memoising on (index, remaining) gives the same count.', time: 'O(n × amount)', space: 'O(n × amount)' },
  ],
}

function CoinChange2Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Count combinations rather than permutations by fixing coin order; amount zero has one empty combination."}</p>} renderVisual={({ run, step }) => <CoinChange2Scene run={run} step={step} />} />
}

export default CoinChange2Visualizer;
