import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/strobogrammatic-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import StrobogrammaticNumberScene from './StrobogrammaticNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '246',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Digits (text of 0–9)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.input[0]) })),
  complexity: 'Time O(n) for n digits, because each pair of positions is visited once. Space O(1) for the two pointers and a fixed rotation table.',
  question: 'Decide whether a digit string looks the same after a 180-degree turn. Each digit must turn into a valid digit, and it must land on the mirror position.',
  intuition: 'We compare the outer pair of digits and repeat it, moving inward, until the pointers cross or one pair fails.',
  approaches: [
    { name: 'Two pointers from both ends', intuition: 'Compare the left digit, rotated, with the right digit. Move inward and stop at the first mismatch.', time: 'O(n)', space: 'O(1)' },
    { name: 'Build the rotated string', intuition: 'Rotate each digit from the end to the start, then compare the new string with the original.', time: 'O(n)', space: 'O(n)' },
  ],
}

function StrobogrammaticNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <StrobogrammaticNumberScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each pair must rotate into its mirror partner, so a single mismatch settles the answer.</p>
  </>} />
}

export default withProblemStory(StrobogrammaticNumberVisualizer, storyGuide);
