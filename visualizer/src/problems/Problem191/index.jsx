import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/number-of1-bits.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NumberOf1BitsScene from './NumberOf1BitsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '191',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (unsigned 32-bit integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time O(k) where k is the number of set bits (at most 32). Space O(1).',
  question: 'Count the set bits of a 32-bit unsigned integer.',
  intuition: 'Each n AND (n - 1) erases exactly one set bit. Repeat until n is zero, and the number of erasures is the answer.',
  approaches: [
    { name: 'Clear the lowest set bit', intuition: 'n AND (n - 1) removes the lowest set bit. Count how many clears reach zero.', time: 'O(k)', space: 'O(1)' },
  ],
}

function NumberOf1BitsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NumberOf1BitsScene run={run} step={step} />} />
}

export default withProblemStory(NumberOf1BitsVisualizer, storyGuide);
