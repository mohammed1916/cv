import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/convert-bst-to-greater-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GreaterTreeScene from './GreaterTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '538',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Binary search tree as a level-order JSON array (null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.root) })),
  complexity: 'Time is O(n): each node is visited once. Space is O(h) for the recursion stack, where h is the tree height.',
  question: 'Change each key of a binary search tree to the sum of its own key and every larger key in the tree.',
  approaches: [
    { name: 'Reverse in-order traversal', intuition: 'In-order traversal visits keys from smallest to largest, so reversing it (right, node, left) visits keys from largest to smallest. A running total then already contains every larger key when a node is reached.', time: 'O(n)', space: 'O(h)' },
  ],
}

function ConvertBSTToGreaterTreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <GreaterTreeScene run={run} step={step} />} />
}

export default withProblemStory(ConvertBSTToGreaterTreeVisualizer, storyGuide);
