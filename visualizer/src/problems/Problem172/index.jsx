import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/factorial-trailing-zeroes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FactorialTrailingZeroesScene from './FactorialTrailingZeroesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '172',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Whole number n from 0 to 10000',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(log5 n), one step per power of five up to n. Space is O(1).',
  question: 'Given n, count how many zeros appear at the end of n factorial in decimal.',
  approaches: [
    { name: 'Count factors of five', intuition: 'Every trailing zero needs a factor of 10, which is a factor of 2 and a factor of 5. Factors of 2 are more plentiful, so count the factors of 5 by summing n divided by each power of five.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function FactorialTrailingZeroesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FactorialTrailingZeroesScene run={run} step={step} />} />
}

export default withProblemStory(FactorialTrailingZeroesVisualizer, storyGuide);
