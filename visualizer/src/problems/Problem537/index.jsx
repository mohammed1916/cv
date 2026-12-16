import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/complex-number-multiplication.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ComplexMultiplicationScene from './ComplexMultiplicationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '537',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two complex numbers, separated by a comma (real+imaginaryi)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.num1}, ${example.num2}` })),
  complexity: 'Time is O(1): four integer products and two sums, whatever the input. Space is O(1) for the parsed parts and the result.',
  question: 'Multiply two complex numbers written as strings in the form real+imaginaryi, and return the product in the same form.',
  approaches: [
    { name: 'Expand the product with i² = −1', intuition: 'Parse a, b, c and d. The real part is ac − bd because i·i = −1, and the imaginary part is ad + bc.', time: 'O(1)', space: 'O(1)' },
  ],
}

function ComplexNumberMultiplicationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ComplexMultiplicationScene run={run} step={step} />} />
}

export default withProblemStory(ComplexNumberMultiplicationVisualizer, storyGuide);
