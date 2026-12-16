import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--94.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InorderTraversalScene from './InorderTraversalScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '94',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree as a level-order JSON array (null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Time is O(n): each node is pushed once and popped once. Space is O(h), the height of the tree, for the explicit stack.',
  question: 'Given the root of a binary tree, return the values of its nodes in left, node, right order.',
  approaches: [
    { name: 'Iterative stack', intuition: 'Push every node while going left, then pop one, record it, and continue into its right subtree. The stack holds exactly the ancestors whose turn has not come yet.', time: 'O(n)', space: 'O(h)' },
  ],
}

function InorderTraversalVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <InorderTraversalScene run={run} step={step} />} />
}

export default withProblemStory(InorderTraversalVisualizer, storyGuide);
