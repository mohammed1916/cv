import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/maximum-subarray.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_MAX_LENGTH } from './algorithm';
import MaxSubarrayScene from './MaxSubarrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '53',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: `nums (JSON array of integers, at most ${VISUAL_MAX_LENGTH} values)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n), one pass over the array. Space is O(1).',
  question: 'Find the contiguous, non-empty segment of an integer array whose sum is largest, and return that sum.',
  approaches: [
    { name: 'Kadane running sum', intuition: 'Keep the best sum of a segment that ends at the current index. Restart at zero whenever that sum is negative, since a negative prefix can only lower the next sum.', time: 'O(n)', space: 'O(1)' },
  ],
}

function MaximumSubarrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaxSubarrayScene run={run} step={step} />} />
}

export default withProblemStory(MaximumSubarrayVisualizer, storyGuide);
