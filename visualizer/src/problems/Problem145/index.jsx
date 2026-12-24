import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-tree-postorder-traversal.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TreePostorderScene from './TreePostorderScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '145',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree in level order (JSON array, null for missing children)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n): each node is pushed and popped once on each stack. Space is O(n) across the two stacks in the worst case.',
  intuition: 'We pop a node, record it, push its children, and repeat until stack 1 is empty. Stack 2 then reverses the order.',
  question: 'Given the root of a binary tree, return the values of its nodes in postorder: the left subtree, then the right subtree, then the node. Use iteration instead of recursion.',
  approaches: [
    { name: 'Two stacks', intuition: 'The first stack walks the tree, and the second collects nodes so that popping it yields left, right, node order.', time: 'O(n)', space: 'O(n)' },
  ],
}

function BinaryTreePostorderVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TreePostorderScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><BinaryTreePostorderVisualizer /></StoryGuideContext.Provider>
}
