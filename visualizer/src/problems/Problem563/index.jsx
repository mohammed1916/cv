import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-tree-tilt.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BinaryTreeTiltScene from './BinaryTreeTiltScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '563',
  intuition: "We visit each node in post-order, and we repeat until the whole tree has been visited and every tilt is added.",
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order array with null for missing nodes (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n) for n nodes: each node is visited once and does O(1) work. Space is O(h) for the recursion stack, where h is the tree height.',
  question: 'For each node, the tilt is the absolute difference between the sum of its left subtree and the sum of its right subtree. Return the total tilt over all nodes.',
  approaches: [
    { name: 'Post-order DFS returning subtree sums', intuition: 'Each call returns its subtree sum, so a parent can compute its tilt from its children without rescanning the subtrees.', time: 'O(n)', space: 'O(h)' },
  ],
}

function BinaryTreeTiltVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BinaryTreeTiltScene run={run} step={step} />} />
}

export default withProblemStory(BinaryTreeTiltVisualizer, storyGuide);
