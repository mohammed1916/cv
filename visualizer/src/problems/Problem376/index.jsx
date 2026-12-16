import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--376.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WiggleSubsequenceScene from './Problem376Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '376',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (comma-separated, for example 8,3,11,11,5)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.nums.join(',') })),
  complexity: 'Time is O(n) for n values. Space is O(1) for the two counters (the visual keeps the chosen indices too).',
  intuition: 'We do this step and repeat it until the last value: compare each value with the one before it, and extend the wiggle when the direction flips.',
  question: 'Given integers, find the length of the longest subsequence whose consecutive differences are non-zero and alternate in sign.',
  approaches: [
    { name: 'Up and down counters', intuition: 'Track the longest wiggle ending with a rise (up) and with a fall (down). A rise extends a fall-ending wiggle, and a fall extends a rise-ending one.', time: 'O(n)', space: 'O(1)' },
  ],
}

function WiggleSubsequenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WiggleSubsequenceScene run={run} step={step} />} />
}

export default withProblemStory(WiggleSubsequenceVisualizer, storyGuide);
