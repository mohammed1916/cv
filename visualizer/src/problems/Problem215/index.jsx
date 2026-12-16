import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/kth-largest-element.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KthLargestElementScene from './KthLargestElementScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '215',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"nums": [...], "k": n}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  intuition: 'Keep only the k largest values seen so far in a min-heap. Its root is the smallest of them, which is the kth largest overall.',
  complexity: 'Time is O(n log k) and space is O(k) for the size-k heap.',
  question: 'Given an unsorted array and k, return the kth largest element counting duplicates as separate ranks.',
  approaches: [
    { name: 'Size-k min-heap', intuition: 'Keep only the k largest values seen so far; the heap root is the smallest of them, which is the kth largest overall.', time: 'O(n log k)', space: 'O(k)' },
  ],
}

function KthLargestElementVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <KthLargestElementScene run={run} step={step} />} />
}

export default withProblemStory(KthLargestElementVisualizer, storyGuide);
