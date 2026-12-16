import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sliding-window-median.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TwoHeapWindowScene from './TwoHeapWindowScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '480',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums and k (the walkthrough accepts up to 40 values)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, k: example.k }),
  })),
  complexity: 'Time is O(n log k): each value is inserted once and removed lazily once, with heap operations of O(log k). Space is O(k).',
  question: 'Given an array and a window size k, return the median of every window of k consecutive values.',
  approaches: [
    { name: 'Two heaps with lazy deletion', intuition: 'Keep the lower half in a max-heap and the upper half in a min-heap. Expired values are marked and removed when they reach a top.', time: 'O(n log k)', space: 'O(k)' },
    { name: 'Sorted window', intuition: 'Keep the window in sorted order, insert and remove by binary search, and read the middle. Simpler, but the moves cost O(k) each.', time: 'O(n k)', space: 'O(k)' },
  ],
}

function SlidingWindowMedianVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TwoHeapWindowScene run={run} step={step} />} />
}

export default withProblemStory(SlidingWindowMedianVisualizer, storyGuide);
