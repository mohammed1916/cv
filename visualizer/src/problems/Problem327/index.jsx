import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/count-of-range-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountofRangeSumScene from './CountofRangeSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '327',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON input: { "nums": [integers], "lower": integer, "upper": integer }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, lower: example.lower, upper: example.upper }) })),
  complexity: 'Time is O(n log n): merge sort on n + 1 prefix sums, with two linear pointer sweeps per level. Space is O(n) for the prefix sums and merge buffer.',
  question: 'Given integers and a range [lower, upper], count the contiguous subarrays whose sum lies inside that range, inclusive.',
  approaches: [
    { name: 'Merge sort on prefix sums', intuition: 'A subarray sum is a difference of two prefix sums. Sorting halves lets two sweeping pointers count the qualifying cross pairs, then the halves merge.', time: 'O(n log n)', space: 'O(n)' },
    { name: 'Check every pair of prefix sums', intuition: 'Compare every pair of prefix sums. Correct but quadratic, so it is used only as the test oracle.', time: 'O(n^2)', space: 'O(n)' },
  ],
};

function CountofRangeSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountofRangeSumScene run={run} step={step} />} />;
}

export default withProblemStory(CountofRangeSumVisualizer, storyGuide);
