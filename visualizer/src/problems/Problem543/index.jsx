import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/diameter-binary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DiameterBinaryTreeScene from './DiameterBinaryTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '543',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order JSON array, null for a missing child',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n): each node is visited once. Space is O(h) for the recursion stack, where h is the tree height. The visual view is limited to 31 nodes.',
  question: 'Given the root of a binary tree, return the length of its diameter: the number of edges on the longest path between any two nodes. The path may or may not pass through the root.',
  approaches: [
    { name: 'Post-order DFS returning depth', intuition: 'Each node returns its height. At each node, left height plus right height is the best path that bends there, so record it while returning the height.', time: 'O(n)', space: 'O(h)' },
  ],
}

function DiameterBinaryTree() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DiameterBinaryTreeScene run={run} step={step} />} />
}

export default withProblemStory(DiameterBinaryTree, storyGuide);
