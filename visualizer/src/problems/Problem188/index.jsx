import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/best-time-buy-sell-stock-iv.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BestTimeBuySellStockIVScene from './BestTimeBuySellStockIVScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '188',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with k and prices',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ k: example.k, prices: example.prices }) })),
  complexity: 'Time O(k·n) for the table, or O(n) when k ≥ n/2. Space O(k·n) for the table, O(1) for the shortcut.',
  question: 'Given daily prices and a limit k, find the largest profit from at most k buy-then-sell pairs, holding at most one share at a time.',
  approaches: [
    { name: 'Transaction DP with a running best buy', intuition: 'dp[t][i] is the best profit using at most t pairs through day i. Keep best = max(dp[t-1][j] - prices[j]) so each day costs O(1).', time: 'O(k·n)', space: 'O(k·n)' },
    { name: 'Unlimited shortcut', intuition: 'When k is at least n/2 the cap never binds, so add every rise between neighbouring days.', time: 'O(n)', space: 'O(1)' },
  ],
}

function BestTimeBuySellStockIVVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BestTimeBuySellStockIVScene run={run} step={step} />} />
}

export default withProblemStory(BestTimeBuySellStockIVVisualizer, storyGuide);
