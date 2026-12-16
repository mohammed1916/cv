import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/lcabinary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LCABinaryTreeScene from './LCABinaryTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '236',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree as JSON: {"root": [...], "p": n, "q": m}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ root: example.arr, p: example.p, q: example.q }),
  })),
  complexity: 'Time is O(n): every node is visited at most once. Space is O(h) for the recursion stack, where h is the tree height.',
  question: 'In a binary tree with unique values, find the lowest node that has both given values somewhere below it (a node counts as its own descendant).',
  approaches: [
    { name: 'Post-order recursion', intuition: 'Ask each subtree whether it returns a target. A node whose left and right subtrees each return a target is the split point. Otherwise pass up whichever side returned something.', time: 'O(n)', space: 'O(h)' },
  ],
};

function LCABinaryTreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LCABinaryTreeScene run={run} step={step} />} />;
}

export default withProblemStory(LCABinaryTreeVisualizer, storyGuide);
