import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--333.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LargestBSTSubtreeScene from './LargestBSTSubtreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '333',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order tree (JSON array, null for missing nodes)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.inputs) })),
  complexity: 'Time is O(n) for n nodes, since each node is visited once in postorder. Space is O(h) for the recursion, where h is the tree height.',
  question: 'Given a binary tree, find the largest subtree whose nodes form a binary search tree, where left values are strictly smaller and right values strictly larger, and return its node count.',
  approaches: [
    { name: 'Postorder with min, max, and size', intuition: 'Each child reports whether its subtree is a BST and its min, max and size. A node joins a BST only if both children are BSTs and its value fits strictly between them.', time: 'O(n)', space: 'O(h)' },
  ],
}

function LargestBSTSubtreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LargestBSTSubtreeScene run={run} step={step} />} />
}

export default withProblemStory(LargestBSTSubtreeVisualizer, storyGuide);
