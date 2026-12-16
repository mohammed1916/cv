import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/subarray-sum-equals-k.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubarraySumKScene from './SubarraySumKScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '560',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums (array) and k (integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  complexity: 'Time is O(n) for n numbers, with one hash-map lookup and one update per number. Space is O(n) for the map of prefix sums.',
  question: 'Count the contiguous, non-empty subarrays whose sum equals k. The numbers can be negative, so a sliding window does not apply.',
  intuition: 'We keep a running prefix sum, and repeat for each number, counting earlier prefixes that match, until the array ends.',
  approaches: [
    { name: 'Prefix sums with a hash map', intuition: 'If the prefix sum is P, every earlier prefix equal to P − k ends a subarray with sum k. Store prefix counts as you go.', time: 'O(n)', space: 'O(n)' },
  ],
}

function SubarraySumKVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SubarraySumKScene run={run} step={step} />} />
}

export default withProblemStory(SubarraySumKVisualizer, storyGuide);
