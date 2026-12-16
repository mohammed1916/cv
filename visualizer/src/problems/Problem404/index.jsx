import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--404.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem404Scene from './Problem404Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '404',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree (nested JSON object with val, left, right)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Time is O(n) because each node is visited once. Space is O(h) for the recursion stack, where h is the tree height.',
  question: 'Given a binary tree, add the values of every node that is a left child and has no children of its own.',
  approaches: [
    { name: 'Depth-first walk with a left flag', intuition: 'Pass down whether the current node is a left child. At a leaf, add its value only when that flag is set.', time: 'O(n)', space: 'O(h)' },
  ],
}

function SumOfLeftLeavesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem404Scene run={run} step={step} />} />
}

export default withProblemStory(SumOfLeftLeavesVisualizer, storyGuide);
