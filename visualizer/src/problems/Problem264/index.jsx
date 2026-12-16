import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/264.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UglyNumberIIScene from './UglyNumberIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '264',
  parse: parseInput,
  build: n => assertWorkspaceRun(algorithm, buildTrace(n)),
  inputLabel: 'Position n (integer, or a one-item array such as [10])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n) with three pointers. Space is O(n) for the generated sequence.',
  question: 'Find the nth positive integer whose only prime factors are 2, 3 and 5, counting 1 as the first.',
  intuition: 'We do this step and repeat it until the sequence holds n ugly numbers. Each new term is the smallest of the next multiples by 2, 3 and 5, so the list grows in order.',
  approaches: [
    { name: 'Three-pointer merge', intuition: 'Each new term is the smallest of the next multiples by 2, 3 and 5. Advance every pointer that produced it, so duplicates are never emitted.', time: 'O(n)', space: 'O(n)' },
  ],
}

function UglyNumberIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <UglyNumberIIScene run={run} step={step} />} />
}

export default withProblemStory(UglyNumberIIVisualizer, storyGuide);
