import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/optimal-division.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import OptimalDivisionScene from './OptimalDivisionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '553',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Array of integers (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.array })),
  complexity: 'Time is O(n) to build the string. Space is O(n) for the output.',
  question: 'Given positive integers, insert division and parentheses between them to make the largest quotient, and return one expression that achieves it.',
  intuition: 'We keep the first number on top and repeat the chain of later numbers in the denominator until the list runs out.',
  approaches: [
    { name: 'Fixed bracketing a / (b / c / ... / z)', intuition: 'Dividing by a quotient is largest when that quotient is as small as possible. Putting every later number after the first division in one denominator chain does that.', time: 'O(n)', space: 'O(n)' },
  ],
}

function OptimalDivisionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <OptimalDivisionScene run={run} step={step} />} />
}

export default withProblemStory(OptimalDivisionVisualizer, storyGuide);
