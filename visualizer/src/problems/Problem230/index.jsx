import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/kth-smallest.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KthSmallestBstScene from './KthSmallestBstScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '230',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON {"root": level-order array with nulls, "k": n}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ root: example.arr, k: example.k }) })),
  complexity: 'Time is O(h + k) for a walk that stops after the k-th visit, and O(n) in the worst case. Space is O(h) for the recursion, where h is the tree height.',
  question: 'Given a binary search tree and a number k, return the value of the k-th smallest node.',
  intuition: 'Walking a binary search tree in order visits values from smallest to largest. Count the visits and stop at the k-th one.',
  approaches: [
    { name: 'In-order walk with early stop', intuition: 'In-order traversal of a binary search tree visits values in ascending order. Count visits and stop at the k-th one.', time: 'O(h + k)', space: 'O(h)' },
  ],
};

function KthSmallestVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <KthSmallestBstScene run={run} step={step} />} />;
}

export default withProblemStory(KthSmallestVisualizer, storyGuide);
