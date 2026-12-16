import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/partition-equal-subset.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PartitionSumScene from './PartitionSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '416',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of positive integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n × S) for n numbers and total sum S (S/2 is the sum the table covers). Space is O(S) for the reachable table.',
  question: 'Decide whether the numbers can be split into two groups with equal sums.',
  approaches: [
    { name: '0/1 knapsack over sums', intuition: 'Mark which sums up to half the total are reachable. Each number may be added once by sweeping sums downward, and the answer is whether the half-total is reachable.', time: 'O(n × S)', space: 'O(S)' },
    { name: 'Subset enumeration', intuition: 'Try every subset. Exact but exponential, so only useful as a check on small inputs.', time: 'O(2^n)', space: 'O(n)' },
  ],
};

function PartitionEqualSubsetVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PartitionSumScene run={run} step={step} />} />;
}

export default withProblemStory(PartitionEqualSubsetVisualizer, storyGuide);
