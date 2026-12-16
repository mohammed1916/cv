import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/min-cost-climbing-stairs.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinCostClimbingStairsScene from './MinCostClimbingStairsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '746',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of step costs',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  intuition: 'Build the cheapest cost to reach each step from the two steps below it, then take the cheaper of the last two.',
  complexity: 'Time is O(n) and space is O(n) for the dp table. Keeping only the last two values reduces the space to O(1).',
  question: 'Each step has a cost to stand on. The climber may start on step 0 or step 1, moves one or two steps at a time, and pays the cost of each step it leaves. Find the least total cost to reach the top.',
  approaches: [
    { name: 'Bottom-up dynamic programming', intuition: 'dp[i] is the least cost to reach step i. Step i is reached from i-1 or i-2, so take the cheaper of those two candidates.', time: 'O(n)', space: 'O(n)' },
  ],
}

function MinCostClimbingStairsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MinCostClimbingStairsScene run={run} step={step} />} />
}

export default withProblemStory(MinCostClimbingStairsVisualizer, storyGuide);
