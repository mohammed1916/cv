import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/4sum-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PairSumScene from './PairSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '454',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Four lines, one comma-separated array each (up to 6 values in this visual)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: [example.nums1, example.nums2, example.nums3, example.nums4].map(array => array.join(',')).join('\n'),
  })),
  complexity: 'Time is O(n²) for the pair table plus O(n²) lookups, so O(n²) overall. Space is O(n²) for the table of pair sums in the worst case.',
  question: 'Given four integer arrays of equal length, count the index tuples (i, j, k, l) for which nums1[i] + nums2[j] + nums3[k] + nums4[l] is zero.',
  approaches: [
    { name: 'Hash the first two, look up the last two', intuition: 'Count every sum of a pair from the first two arrays. For each pair from the last two arrays, add the stored count of the negated sum, which counts repeated values correctly.', time: 'O(n²)', space: 'O(n²)' },
  ],
}

function PairSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PairSumScene run={run} step={step} />} />
}

export default withProblemStory(PairSumVisualizer, storyGuide);
