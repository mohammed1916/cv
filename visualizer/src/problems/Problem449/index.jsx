import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import { toLevelOrder } from '../../components/shared/binaryTree.js';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/serialize-and-deserialize-bst.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SerializeBSTScene from './SerializeBSTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '449',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Tree (JSON level-order array, null for missing children)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(toLevelOrder(example.tree)) })),
  intuition: 'We do this step and repeat it until every node has been written, then read the values back using bounds.',
  complexity: 'Time is O(n) for both directions, with one visit per node. Space is O(n) for the string and the rebuilt tree, plus the recursion depth.',
  question: 'Design a way to turn a binary search tree into a string and back again into the same tree, without storing anything beyond the string.',
  approaches: [
    { name: 'Preorder with value bounds', intuition: 'Write values in preorder with no null markers. Read them back while passing a lower and upper bound, so a value that does not fit starts a later subtree.', time: 'O(n)', space: 'O(n)' },
  ],
}

function SerializeBSTVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SerializeBSTScene run={run} step={step} />} />
}

export default withProblemStory(SerializeBSTVisualizer, storyGuide);
