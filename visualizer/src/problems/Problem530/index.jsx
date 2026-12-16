import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-absolute-difference-in-bst.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinimumAbsoluteDifferenceInBSTScene from './MinimumAbsoluteDifferenceInBSTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

// The "Mixed signs" preset uses negative values, which the official value range excludes, so the picker skips it.
const examples = authoredExamples
  .filter(example => { try { parseInput(JSON.stringify(example.root)); return true } catch { return false } })
  .map(example => ({ label: example.label, input: JSON.stringify(example.root) }));

const definition = {
  ...algorithm,
  number: '530',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Tree (level-order JSON array, null for absent children)',
  examples,
  complexity: 'Time is O(n) for n nodes, since each node is visited once. Space is O(h) for the recursion stack, where h is the height.',
  question: 'Given a binary search tree, return the smallest absolute difference between the values of any two different nodes.',
  approaches: [
    { name: 'Inorder walk', intuition: 'An inorder walk of a BST yields values in ascending order, so the closest pair is always two neighbours in that sequence.', time: 'O(n)', space: 'O(h)' },
  ],
};

function MinimumAbsoluteDifferenceInBSTVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MinimumAbsoluteDifferenceInBSTScene run={run} step={step} />} />;
}

export default withProblemStory(MinimumAbsoluteDifferenceInBSTVisualizer, storyGuide);
