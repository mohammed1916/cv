import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--364.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem364Scene from './Problem364Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '364',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON nested array of integers, e.g. [1,[4,[6]]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.list) })),
  complexity: 'Time is O(N) for N list elements, since each element is visited once per pass (two passes). Space is O(D) for the recursion depth D.',
  question: 'Given a nested list of integers, weight each integer by how deep it sits counted from the deepest level upward, and return the weighted sum.',
  approaches: [
    { name: 'Two passes over the nesting', intuition: 'The first pass finds the deepest depth that holds an integer. The second pass multiplies each integer by maxDepth - depth + 1 and sums.', time: 'O(N)', space: 'O(D)' },
  ],
}

function Problem364Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem364Scene run={run} step={step} />} />
}

export default withProblemStory(Problem364Visualizer, storyGuide);
