import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/boundary-of-binary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BoundaryOfBinaryTreeScene from './BoundaryOfBinaryTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  intuition: 'We do this step and repeat it along each edge of the tree until the boundary is complete: left edge, leaves, then the right edge reversed.',
  number: '545',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order tree, null for a missing child, e.g. 1,null,2,3,4',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.text })),
  complexity: 'Time is O(n): each node is visited a constant number of times. Space is O(h) for the recursion, where h is the tree height. The visual view is limited to 40 entries.',
  question: 'Given the root of a binary tree, return its boundary: the root, the left boundary top-down, the leaves left to right, and the right boundary bottom-up. Internal nodes are listed once, and the root is listed once.',
  approaches: [
    { name: 'Three passes: left spine, leaves, right spine', intuition: 'Walk down the left side keeping internal nodes, collect every leaf with a left-to-right traversal, then walk down the right side, reverse it, and append.', time: 'O(n)', space: 'O(h)' },
  ],
}

function BoundaryOfBinaryTree() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BoundaryOfBinaryTreeScene run={run} step={step} />} />
}

export default withProblemStory(BoundaryOfBinaryTree, storyGuide);
