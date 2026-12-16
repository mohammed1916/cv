import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-bits.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseBitsScene from './ReverseBitsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '190',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (unsigned 32-bit integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time O(1) for a fixed 32-bit width (32 iterations). Space O(1).',
  question: 'Reverse the bits of a 32-bit unsigned integer and return the number with those bits in reverse order.',
  approaches: [
    { name: 'Shift and append', intuition: 'Take the lowest bit of n, shift it onto the right end of the result, and shift n right. Repeat 32 times.', time: 'O(1)', space: 'O(1)' },
  ],
}

function ReverseBitsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseBitsScene run={run} step={step} />} />
}

export default withProblemStory(ReverseBitsVisualizer, storyGuide);
