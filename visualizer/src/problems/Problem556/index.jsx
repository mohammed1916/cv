import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/next-greater-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NextGreaterScene from './NextGreaterScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '556',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Positive integer n (up to 2^31 − 1)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(d) for d decimal digits (at most 10). Space is O(d) for the digit list.',
  question: 'Return the smallest integer greater than n that uses the same digits, or -1 if it does not exist or does not fit in a 32-bit signed integer.',
  intuition: 'We scan the digits from the right for a pivot, swap it with its successor, and reverse the tail; we stop when no ascent exists.',
  approaches: [
    { name: 'Next permutation of digits', intuition: 'Find the rightmost ascent, swap its left digit with the smallest larger digit to its right, then sort the tail ascending by reversing it.', time: 'O(d)', space: 'O(d)' },
  ],
}

function NextGreaterElementVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NextGreaterScene run={run} step={step} />} />
}

export default withProblemStory(NextGreaterElementVisualizer, storyGuide);
