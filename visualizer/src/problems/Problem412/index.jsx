import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--412.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FizzBuzzLanesScene from './FizzBuzzLanesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '412',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (a whole number)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n) for n numbers, with one divisibility test pair per number. Space is O(n) for the output list.',
  question: 'Return the numbers 1 to n as strings, replacing multiples of 3 with "Fizz", multiples of 5 with "Buzz", and multiples of both with "FizzBuzz".',
  approaches: [
    { name: 'Direct test per number', intuition: 'Test divisibility by 15 first, so a multiple of both gets the combined label, then test 3 and 5 separately, and otherwise use the number itself.', time: 'O(n)', space: 'O(n)' },
  ],
}

function FizzBuzzVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FizzBuzzLanesScene run={run} step={step} />} />
}

export default withProblemStory(FizzBuzzVisualizer, storyGuide);
