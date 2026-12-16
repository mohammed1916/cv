import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/258.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DigitSumScene from './DigitSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '258',
  parse: parseInput,
  build: num => assertWorkspaceRun(algorithm, buildTrace(num)),
  inputLabel: 'Non-negative integer num',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.input[0]) })),
  complexity: 'Time is O(d²) for d decimal digits, because each round scans the digits and the number shrinks quickly. Space is O(1) beyond the digit list. A closed form also exists (digital root), used as the test oracle.',
  question: 'Given a non-negative integer, repeatedly add its decimal digits until the result has one digit, then return that digit.',
  approaches: [
    { name: 'Repeated digit sums', intuition: 'Add the digits of the current number, replace the number with that sum, and repeat until it is below ten.', time: 'O(d²) for d digits', space: 'O(1) extra' },
  ],
}

function AddDigitsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DigitSumScene run={run} step={step} />} />
}

export default withProblemStory(AddDigitsVisualizer, storyGuide);
