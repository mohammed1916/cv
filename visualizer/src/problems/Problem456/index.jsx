import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/132-pattern.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import OneThreeTwoPatternScene from './OneThreeTwoPatternScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '456',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Integers, comma separated (up to ${VISUAL_LIMIT} drawn)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.nums.join(', ') })),
  complexity: 'Time is O(n) because each value is pushed and popped at most once. Space is O(n) for the candidate stack.',
  question: 'Decide whether an integer array contains three values at increasing positions i < j < k whose sizes satisfy nums[i] < nums[k] < nums[j].',
  approaches: [
    { name: 'Right-to-left monotonic stack', intuition: 'Scanning from the right, the popped values are the largest possible "2" values seen so far. Any value below them completes a pattern.', time: 'O(n)', space: 'O(n)' },
    { name: 'Triple scan', intuition: 'Check every index triple directly. Correct but cubic, used here only as the test oracle.', time: 'O(n^3)', space: 'O(1)' },
  ],
}

function OneThreeTwoPatternVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <OneThreeTwoPatternScene run={run} step={step} />} />
}

export default withProblemStory(OneThreeTwoPatternVisualizer, storyGuide);
