import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-tree-vertical-order.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BinaryTreeVerticalOrderTraversalScene from './BinaryTreeVerticalOrderTraversalScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '314',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree as level-order JSON: { "tree": [3, 9, 20, null, null, 15, 7] }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ tree: example.tree }) })),
  complexity: 'Time is O(n log n) in the worst case for the column sort, and O(n) for the traversal itself. Space is O(n) for the queue and the columns.',
  question: 'Given a binary tree, group its node values by vertical column. Column 0 holds the root, a left child is one column left of its parent, and a right child one column right. Output the columns from left to right, each read from top to bottom.',
  approaches: [
    { name: 'BFS with column keys', intuition: 'Queue each node with its column. Breadth-first order gives top-to-bottom and left-to-right order inside every column.', time: 'O(n log n) with sorted columns', space: 'O(n)' },
    { name: 'DFS with depth-sorted columns', intuition: 'Record each node with its column and depth, then sort by column and depth. Ties within a depth keep left-to-right order.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function BinaryTreeVerticalOrderTraversalVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BinaryTreeVerticalOrderTraversalScene run={run} step={step} />} />
}

export default withProblemStory(BinaryTreeVerticalOrderTraversalVisualizer, storyGuide);
