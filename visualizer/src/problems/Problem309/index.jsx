import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--309.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BestTimeBuySellStockCooldownScene from './BestTimeBuySellStockCooldownScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '309',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Prices (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.prices) })),
  complexity: 'One pass over the prices with constant work per day. Time is O(n) and space is O(n) for the traced arrays (O(1) is possible with rolling variables). Visual trace limit: at most 200 days.',
  intuition: 'Track two running values: the best profit while holding a share, and the best profit just after selling. A buy on day i must look back two days, because yesterday is the cooldown day.',
  question: 'Given daily share prices, choose buy and sell days to maximise profit. You may hold at most one share, and after selling you must wait one day before buying again.',
  approaches: [
    { name: 'Hold / sold DP with a cooldown day', intuition: 'Track the best profit while holding and the best profit just after selling. A buy on day i uses the sale from day i-2 or earlier.', time: 'O(n)', space: 'O(n) traced (O(1) rolling)' },
  ],
}

function BestTimeBuySellStockCooldownVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BestTimeBuySellStockCooldownScene run={run} step={step} />} />
}

export default withProblemStory(BestTimeBuySellStockCooldownVisualizer, storyGuide);
