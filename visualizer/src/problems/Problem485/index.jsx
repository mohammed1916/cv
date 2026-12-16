import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/max-consecutive-ones.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaxConsecutiveOnesScene from './MaxConsecutiveOnesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '485',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Binary array (comma or space separated)',
  examples: authoredExamples.map(example => ({ label: example.label, input: (example.nums ?? []).join(',') })),
  complexity: 'Time is O(n): one pass over the array. Space is O(1) beyond the input.',
  question: 'Given a binary array, find the length of the longest unbroken block of 1s.',
  approaches: [
    { name: 'Single pass with a running count', intuition: 'Count the current block of 1s, reset it on every 0, and keep the largest count seen.', time: 'O(n)', space: 'O(1)' },
  ],
}

function MaxConsecutiveOnesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaxConsecutiveOnesScene run={run} step={step} />} />
}

export default withProblemStory(MaxConsecutiveOnesVisualizer, storyGuide);
