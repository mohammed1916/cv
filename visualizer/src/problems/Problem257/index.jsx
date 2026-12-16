import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-tree-paths.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BinaryTreePathsScene from './BinaryTreePathsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '257',
  parse: parseInput,
  build: values => assertWorkspaceRun(algorithm, buildTrace(values)),
  inputLabel: 'Heap-slot array (null = absent node)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n) for n nodes, because each node is visited once and each path string is built once per leaf. Space is O(h) for the recursion and current path, plus the output strings.',
  question: 'Given a binary tree, list every path from the root to a leaf, written as node values joined by arrows.',
  approaches: [
    { name: 'Depth-first search with a shared path', intuition: 'Push each value as you enter a node, save the joined path at a leaf, and pop when you leave the node so the path is correct for the next branch.', time: 'O(n)', space: 'O(h) plus output' },
  ],
}

function BinaryTreePathsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BinaryTreePathsScene run={run} step={step} />} />
}

export default withProblemStory(BinaryTreePathsVisualizer, storyGuide);
