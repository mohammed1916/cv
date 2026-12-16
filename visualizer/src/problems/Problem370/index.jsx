import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--370.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem370Scene from './Problem370Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '370',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON object with length and updates [start, end, inc]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ length: example.length, updates: example.updates }) })),
  complexity: 'Time is O(length + k) for k updates: each update touches two cells, then one prefix-sum pass. Space is O(length).',
  question: 'Start with an array of zeros. Apply each inclusive range increment, then return the final array.',
  approaches: [
    { name: 'Difference array with prefix sum', intuition: 'Record each increment as +inc at its start and −inc just after its end. A single running sum then restores every value.', time: 'O(length + k)', space: 'O(length)' },
  ],
}

function Problem370Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem370Scene run={run} step={step} />} />
}

export default withProblemStory(Problem370Visualizer, storyGuide);
