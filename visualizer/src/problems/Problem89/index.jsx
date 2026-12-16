import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/gray-code.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GrayCodeScene from './GrayCodeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '89',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n, a whole number from 1 to 8 for the walkthrough (official range 1 to 16)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(2^n) because the output has 2^n codes, and each code is built once. Space is O(2^n) for the output.',
  question: 'Produce a sequence of all 2^n n-bit values that starts with 0, where each pair of neighbouring values differs in exactly one bit.',
  approaches: [
    { name: 'Binary-reflected reflection', intuition: 'Start with [0]. For each new bit, append the existing codes in reverse with that bit set. Reversing makes the join between the halves differ by one bit.', time: 'O(2^n)', space: 'O(2^n)' },
    { name: 'Closed form i XOR (i >> 1)', intuition: 'The i-th Gray code is i XOR half of i. Used as the oracle in the tests.', time: 'O(2^n)', space: 'O(2^n)' },
  ],
}

function GrayCodeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <GrayCodeScene run={run} step={step} />} />
}

export default withProblemStory(GrayCodeVisualizer, storyGuide);
