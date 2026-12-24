import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-tree-preorder-traversal.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TreePreorderScene from './TreePreorderScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '144',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree in level order (JSON array, null for missing children)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n), since each node is pushed and popped once. Space is O(h) for the stack, where h is the tree height.',
  intuition: 'We pop a node, record it, and repeat until the stack is empty.',
  question: 'Given the root of a binary tree, return the values of its nodes in preorder: the node, then its left subtree, then its right subtree. Use iteration instead of recursion.',
  approaches: [
    { name: 'Explicit stack', intuition: 'Pop a node, record it, then push its right child before its left child. The left child is popped next, so the order is node, left, right.', time: 'O(n)', space: 'O(h)' },
  ],
}

function BinaryTreePreorderVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TreePreorderScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><BinaryTreePreorderVisualizer /></StoryGuideContext.Provider>
}
