import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/intersection-of-two-arrays.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IntersectionScene from './IntersectionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '349',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'JSON: {"nums1": [...], "nums2": [...]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums1: example.nums1, nums2: example.nums2 }),
  })),
  complexity: 'Time is O(n + m): build a set from nums1, then test each value of nums2 once. Space is O(n + m) for the sets.',
  question: 'Given two integer arrays, return the distinct values that appear in both. The order of the result does not matter.',
  approaches: [
    { name: 'Hash set membership', intuition: 'Store the first array in a set, then scan the second array and keep each value the set contains. A result set removes duplicates.', time: 'O(n + m)', space: 'O(n + m)' },
  ],
}

function IntersectionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IntersectionScene run={run} step={step} />} />
}

export default withProblemStory(IntersectionVisualizer, storyGuide);
