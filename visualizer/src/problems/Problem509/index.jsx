import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/fibonacci-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FibonacciNumberScene from './FibonacciNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '509',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (whole number, 0–30)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n) additions. Space is O(n) for the table, which can be reduced to O(1) by keeping only the last two values.',
  intuition: 'We repeat one step: add the two previous terms and store the sum. The loop stops once index n is stored, and that entry is the answer.',
  question: 'Given n, return the n-th number of the sequence that starts 0, 1 and adds the two previous terms.',
  approaches: [
    { name: 'Bottom-up table', intuition: 'Store each term once, starting from the two base cases, and build upward to n.', time: 'O(n)', space: 'O(n)' },
  ],
}

function FibonacciNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FibonacciNumberScene run={run} step={step} />} />
}

export default withProblemStory(FibonacciNumberVisualizer, storyGuide);
