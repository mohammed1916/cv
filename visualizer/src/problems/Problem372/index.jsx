import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/super-power.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SuperPowScene from './Problem372Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '372',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Base ; exponent digits (for example 47 ; 1,2,3,4)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.base} ; ${example.exponents.join(',')}` })),
  complexity: 'Time is O(n) for n exponent digits, with 10 multiplications per digit to shift the base. Space is O(1) beyond the digit list.',
  question: 'Compute a raised to the power b modulo 1337, where b is given as a list of decimal digits too large to build directly.',
  approaches: [
    { name: 'Digit-by-digit with modular shifts', intuition: 'a^b equals the product over each digit of (a^(10^i))^(digit). Process digits from the right, keeping a^(10^i) reduced modulo 1337.', time: 'O(n)', space: 'O(1)' },
  ],
}

function SuperPowVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SuperPowScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(SuperPowVisualizer, storyGuide);
