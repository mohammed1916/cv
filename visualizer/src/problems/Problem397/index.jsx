import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--397.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem397Scene from './Problem397Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '397',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (positive integer up to 2^31 − 1)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(log n) because the greedy choice roughly halves the value each step. Space is O(1) beyond the steps counter.',
  intuition: 'We do this step and repeat it until n reaches 1.',
  question: 'Starting from a positive integer n, each step halves an even n, or changes an odd n by plus or minus 1. Find the minimum number of steps to reach 1.',
  approaches: [
    { name: 'Greedy on the low two bits', intuition: 'For an odd n, subtracting 1 is better when n mod 4 = 1 or n = 3; otherwise adding 1 leads to more trailing zeros.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function Problem397Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem397Scene run={run} step={step} />} />
}

export default withProblemStory(Problem397Visualizer, storyGuide);
