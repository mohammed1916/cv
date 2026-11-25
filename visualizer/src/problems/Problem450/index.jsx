import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/delete-node-in-a-bst.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DeleteBSTNodeScene from './DeleteBSTNodeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '450',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Tree and key (JSON object: {"tree": level-order array, "key": integer})',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ tree: example.root, key: example.key }) })),
  complexity: 'Time is O(h) to find the key and O(h) more for a successor, where h is the height. Space is O(h) for the recursion.',
  question: 'Delete the node with a given key from a binary search tree and return the root of the updated tree, keeping it a valid BST.',
  approaches: [
    { name: 'Recursive search, then splice or successor', intuition: 'Descend by comparison. A node with at most one child is spliced out. A node with two children takes the value of its inorder successor, which is then deleted from the right subtree.', time: 'O(h)', space: 'O(h)' },
  ],
}

function DeleteBSTNodeVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <DeleteBSTNodeScene run={run} step={step} />} />
}

export default withProblemStory(DeleteBSTNodeVisualizer, storyGuide);
