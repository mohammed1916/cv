import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/coin-change.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, MAX_VISUAL_AMOUNT, MAX_VISUAL_COINS } from './algorithm';
import CoinChangeScene from './CoinChangeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '322',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `JSON: { "coins": [positive integers], "amount": integer } (amount ≤ ${MAX_VISUAL_AMOUNT}, ≤ ${MAX_VISUAL_COINS} coins for the visual)`,
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ coins: example.coins, amount: example.amount }),
  })),
  complexity: 'Time is O(amount × k) for k coin types: every amount checks every coin once. Space is O(amount) for the dp table.',
  question: 'Given coin denominations and a target amount, find the fewest coins that add up to the amount, where each denomination may be used any number of times. Return -1 when no combination works.',
  approaches: [
    { name: 'Bottom-up DP over amounts', intuition: 'dp[a] is the fewest coins for amount a. For each a and each coin c no larger than a, dp[a] can come from dp[a − c] + 1. Start from dp[0] = 0 and leave unreachable amounts at infinity.', time: 'O(amount × k)', space: 'O(amount)' },
  ],
}

function CoinChangeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CoinChangeScene run={run} step={step} />} />
}

export default withProblemStory(CoinChangeVisualizer, storyGuide);
