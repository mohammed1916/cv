import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/max-size-subarray-sum-k.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaximumSizeSubarraySumScene from './MaximumSizeSubarraySumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '325',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON input: { "nums": [integers], "k": integer }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  complexity: 'Time is O(n) expected with a hash map (one lookup and at most one insert per number). Space is O(n) for the prefix map.',
  question: 'Given integers and a target k, return the length of the longest contiguous subarray whose sum is exactly k, or 0 if none exists.',
  approaches: [
    { name: 'Prefix sums with first-seen map', intuition: 'A span sums to k when the prefix sum now minus k appeared earlier. Keeping only the first index of each prefix gives the longest span.', time: 'O(n)', space: 'O(n)' },
    { name: 'Check every subarray', intuition: 'Try each start and end and compare sums. Simple, but it repeats work for overlapping spans.', time: 'O(n^2)', space: 'O(1)' },
  ],
};

function MaximumSizeSubarraySumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaximumSizeSubarraySumScene run={run} step={step} />} />;
}

export default withProblemStory(MaximumSizeSubarraySumVisualizer, storyGuide);
