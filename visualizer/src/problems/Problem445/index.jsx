import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/add-two-numbers-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AddTwoNumbersScene from './AddTwoNumbersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '445',
  parse: parseInput,
  build: input => assertWorkspaceRun(algorithm, buildTrace(input)),
  inputLabel: 'l1 and l2 (JSON digit arrays, most significant first)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ l1: example.l1, l2: example.l2 }) })),
  complexity: 'Time is O(m + n) for the two lists. Extra space is O(m + n) for the two stacks and the result, because the digits are read from the most significant end.',
  question: 'Two numbers are stored as linked lists of digits with the most significant digit first. Return their sum as a list in the same form.',
  approaches: [
    { name: 'Stacks with a carry', intuition: 'Push each list onto a stack so the least significant digit is on top, then pop both with a carry and prepend each result digit.', time: 'O(m + n)', space: 'O(m + n)' },
    { name: 'Reverse both lists', intuition: 'Reverse each list in place, add digit by digit with a carry, then reverse the result.', time: 'O(m + n)', space: 'O(1) extra' },
  ],
}

function AddTwoNumbersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AddTwoNumbersScene run={run} step={step} />} />
}

export default withProblemStory(AddTwoNumbersVisualizer, storyGuide);
