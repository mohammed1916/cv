import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-leaves-of-binary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem366Scene from './Problem366Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '366',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON level-order array with null for missing nodes, e.g. [1,2,3,null,4]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n), since each node is visited once. Space is O(h) for the recursion stack, where h is the tree height.',
  question: 'Given a binary tree, repeatedly collect and remove all current leaves, and return the removed values grouped by round.',
  approaches: [
    { name: 'Post-order height grouping', intuition: 'A node is removed in the round equal to the larger of its children rounds. One post-order walk assigns every node its round.', time: 'O(n)', space: 'O(h)' },
  ],
}

function Problem366Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem366Scene run={run} step={step} />} />
}

export default withProblemStory(Problem366Visualizer, storyGuide);
