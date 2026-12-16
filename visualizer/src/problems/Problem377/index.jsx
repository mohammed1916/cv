import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--377.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CombinationSumIVScene from './CombinationSumIVScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// The Zero target preset is dropped: the official target is at least 1.
const examples = authoredExamples
  .filter(example => example.target >= 1)
  .map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, target: example.target }) }))

const definition = {
  ...algorithm,
  number: '377',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Input JSON: {"nums": [...], "target": n}',
  examples,
  complexity: 'Time is O(target × n) for n numbers. Space is O(target) for the dp table.',
  intuition: 'We do this step and repeat it until the target: for each sum, add up the ways that end with each number, reusing the counts of smaller sums.',
  question: 'Given distinct positive numbers, count the ordered sequences of them whose sum is target.',
  approaches: [
    { name: 'Bottom-up dp over sums', intuition: 'dp[i] counts ordered sequences summing to i. Each sequence ends with some num, so dp[i] = sum of dp[i - num] over every num ≤ i.', time: 'O(target × n)', space: 'O(target)' },
  ],
}

function CombinationSumIVVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CombinationSumIVScene run={run} step={step} />} />
}

export default withProblemStory(CombinationSumIVVisualizer, storyGuide);
