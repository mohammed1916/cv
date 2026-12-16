import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/single-element-in-sorted-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SortedPairsScene from './SortedPairsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '540',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sorted array as a JSON array of integers',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(log n): the window halves on each step. Space is O(1).',
  question: 'In a sorted array, every value appears exactly twice except one value that appears once. Return that single value, in O(log n) time if possible.',
  approaches: [
    { name: 'Binary search on pair alignment', intuition: 'Before the single element, each pair starts at an even index. After it, pairs start at odd indices. So the parity of mid, after rounding down to even, tells whether the pair at mid is intact, which decides the side of the single element.', time: 'O(log n)', space: 'O(1)' },
    { name: 'XOR of all values', intuition: 'Equal values cancel under XOR, so the result is the single value. This is O(n) and does not use the sorted order.', time: 'O(n)', space: 'O(1)' },
  ],
}

function SingleElementInSortedArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SortedPairsScene run={run} step={step} />} />
}

export default withProblemStory(SingleElementInSortedArrayVisualizer, storyGuide);
