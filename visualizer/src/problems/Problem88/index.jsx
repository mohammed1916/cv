import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/merge-sorted-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MergeSortedArrayScene from './MergeSortedArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '88',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums1, m, nums2 and n, e.g. {"nums1":[1,2,3,0,0,0],"m":3,"nums2":[2,5,6],"n":3}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums1: example.nums1, m: example.m, nums2: example.nums2, n: example.n }) })),
  complexity: 'Time is O(m + n): each step writes one slot and moves one pointer. Space is O(1), because the merge happens inside nums1.',
  question: 'Two sorted integer arrays are given. The first holds m real values followed by n free slots. Merge the second into the first so that the whole of nums1 is sorted, without a separate output array.',
  approaches: [
    { name: 'Fill from the back', intuition: 'The free slots at the end of nums1 are large enough for every value. Writing the largest remaining value to the back never overwrites an unread value.', time: 'O(m + n)', space: 'O(1)' },
  ],
}

function MergeSortedArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MergeSortedArrayScene run={run} step={step} />} />
}

export default withProblemStory(MergeSortedArrayVisualizer, storyGuide);
