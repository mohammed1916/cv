import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/max-depth-nary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaxDepthNaryScene from './MaxDepthNaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '559',
  parse: parseInput,
  build: tokens => assertWorkspaceRun(algorithm, buildTrace(tokens)),
  inputLabel: 'Level-order N-ary tree (JSON array, null separates child groups)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Time is O(n) for n nodes, since each node is entered once. Space is O(h) for the recursion stack, where h is the depth.',
  question: 'Given an N-ary tree, return the number of nodes on the longest path from the root down to a leaf.',
  intuition: 'We recurse into each child and repeat until every branch returns, then add one for the current node.',
  approaches: [
    { name: 'Recursive depth', intuition: 'A node is one level deeper than its deepest child subtree; an empty tree has depth 0.', time: 'O(n)', space: 'O(h)' },
  ],
}

function MaxDepthNaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaxDepthNaryScene run={run} step={step} />} />
}

export default withProblemStory(MaxDepthNaryVisualizer, storyGuide);
