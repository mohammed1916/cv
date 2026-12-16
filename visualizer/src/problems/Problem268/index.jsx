import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/missing-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem268Scene from './Problem268Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '268',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Numbers (JSON array of distinct values 0..n)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) for one pass over the values. Space is O(1) beyond the input.',
  question: 'Given n distinct numbers taken from 0 to n, find the one number in that range that is missing.',
  approaches: [
    { name: 'Gauss sum difference', intuition: 'The full range 0..n sums to n(n+1)/2. Subtract the sum of the values given; the difference is the missing number.', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem268Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem268Scene run={run} step={step} />} />
}

export default withProblemStory(Problem268Visualizer, storyGuide);
