import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/create-maximum-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CreateMaximumNumberScene from './CreateMaximumNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '321',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: { "nums1": [digits], "nums2": [digits], "k": number }',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums1: example.nums1, nums2: example.nums2, k: example.k }),
  })),
  complexity: 'Time is O(k × (m + n)) for arrays of lengths m and n: there are at most k + 1 splits, and each split runs a stack pass over each array and a merge of length k. Space is O(m + n) for the picks and the candidate.',
  question: 'Given two digit arrays and a length k, build the largest k-digit number using digits from both arrays while keeping the digits from each array in their original order.',
  approaches: [
    { name: 'Try every split with a monotonic stack and merge', intuition: 'Each split takes t digits from nums1 and k − t from nums2. The largest subsequence of each side comes from a stack. Merging the two picks greedily gives the best candidate for that split.', time: 'O(k × (m + n))', space: 'O(m + n)' },
  ],
}

function CreateMaximumNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CreateMaximumNumberScene run={run} step={step} />} />
}

export default withProblemStory(CreateMaximumNumberVisualizer, storyGuide);
