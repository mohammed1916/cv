import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/encode-nary-to-binary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EncodeScene from './Problem431Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '431',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree notation: root->children->grandchildren (for example 10->20,30->40)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.naryStructure })),
  complexity: 'Time is O(n): each N-ary node is visited once and creates one binary node. Space is O(h) for the recursion stack plus O(n) for the output tree, where h is the depth.',
  question: 'Design a reversible encoding that turns an N-ary tree into a binary tree and back, keeping every node and the order of its children.',
  approaches: [
    { name: 'First child as left, siblings as right', intuition: 'The first child becomes the binary left child; each later sibling is chained as the right link of the previous sibling.', time: 'O(n)', space: 'O(h + n)' },
  ],
}

function EncodeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EncodeScene run={run} step={step} />} />
}

export default withProblemStory(EncodeVisualizer, storyGuide);
