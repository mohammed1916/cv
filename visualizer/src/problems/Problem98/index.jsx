import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/validate-bst.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ValidateBSTScene from './ValidateBSTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '98',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Level-order array with null for missing nodes (at most 31 entries)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n) because every node is visited once. Space is O(h) for the recursion, where h is the tree height.',
  question: 'Decide whether a binary tree is a valid binary search tree: every left descendant is strictly smaller than its ancestor and every right descendant is strictly greater.',
  intuition: 'We check this node against its bounds and repeat for each subtree until every node passes or one breaks its bound.',
  approaches: [
    { name: 'DFS with inherited bounds', intuition: 'Pass an open interval down the tree. The left child keeps the lower bound and takes the node as its upper bound; the right child does the reverse.', time: 'O(n)', space: 'O(h)' },
    { name: 'In-order traversal', intuition: 'The in-order sequence of a valid BST is strictly increasing, so check each value against the one before it.', time: 'O(n)', space: 'O(h)' },
  ],
};

function ValidateBSTVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ValidateBSTScene run={run} step={step} />} />;
}

export default withProblemStory(ValidateBSTVisualizer, storyGuide);
