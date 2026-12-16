import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/number-of-digit-one.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NumberOfDigitOneScene from './NumberOfDigitOneScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '233',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integer n (0 or more)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(log n): one step per decimal place of n. Space is O(1).',
  question: 'Given n, count how many times the digit 1 appears when you write out every number from 1 to n.',
  intuition: 'Count the ones one place value at a time. The ones at each place depend only on that place\'s digit and on the digits around it.',
  approaches: [
    { name: 'Place-by-place counting', intuition: 'For each decimal place, the number of ones depends only on the digit at that place and on the digits above and below it. Add those contributions for every place.', time: 'O(log n)', space: 'O(1)' },
  ],
};

function NumberOfDigitOneVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NumberOfDigitOneScene run={run} step={step} />} />;
}

export default withProblemStory(NumberOfDigitOneVisualizer, storyGuide);
