import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/remove-k-digits.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RemoveKDigitsScene from './RemoveKDigitsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '402',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input JSON: {"num": "digits", "k": count}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ num: example.num, k: example.k }),
  })),
  complexity: 'Time is O(n) because each digit is pushed once and popped at most once. Space is O(n) for the stack.',
  intuition: 'We do this step and repeat it, removing a larger digit whenever a smaller one arrives, until no removals are left to spend.',
  question:'Given a string of digits and a count k, delete k digits so that the remaining number is as small as possible. Leading zeros do not count.',
  approaches: [
    { name: 'Monotonic stack with greedy pops', intuition: 'While a removal remains and the top digit is larger than the current digit, pop it. Digits left on the stack are non-decreasing, so any leftover removals come off the end.', time: 'O(n)', space: 'O(n)' },
  ],
}

function RemoveKDigitsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveKDigitsScene run={run} step={step} />} />
}

export default withProblemStory(RemoveKDigitsVisualizer, storyGuide);
